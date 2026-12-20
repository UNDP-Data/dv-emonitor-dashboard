#!/usr/bin/env python3
"""
Walk country folders (IDN, IRQ, KEN, PHL, UGA, ...) and report, for
data-ai.csv and data-human.csv in each folder:
  - total rows
  - rows where is_tfgbv == 1
  - rows where is_target_wehrd == 1
  - rows where is_hate_speech == 1   (N/A if the column doesn't exist)
  - number of rows for each target_affiliation value (data-human.csv only)

Usage:
  python count_stats.py /path/to/root            # root contains IDN/, IRQ/, ...
  python count_stats.py /path/to/root -o out.csv # also save results to CSV
"""
import argparse
import csv
import sys
from collections import Counter
from pathlib import Path

TARGET_FILES = ["data-ai.csv", "data-human.csv"]
FLAG_COLUMNS =["is_tfgbv", "is_target_wehrd", "is_hate_speech"]


def is_one(value):
    """True if the cell is 1. Handles multi-valued cells like '0|1'."""
    if value is None:
        return False
    return "1" in (v.strip() for v in value.split("|"))


def value_counts(rows, column):
    """Rows per value. A multi-valued cell like '4|6' counts once for 4 and once
    for 6. Empty cells are counted under 'blank'."""
    counts = Counter()
    for row in rows:
        parts = [v.strip() for v in (row.get(column) or "").split("|") if v.strip()]
        if not parts:
            counts["blank"] += 1
        for v in set(parts):
            counts[v] += 1
    return counts


def sort_key(value):
    """Numbers in numeric order, 'blank' last."""
    if value == "blank":
        return (2, 0, value)
    try:
        return (0, float(value), value)
    except ValueError:
        return (1, 0, value)


def analyse_file(path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        columns = reader.fieldnames or []
        rows = list(reader)

    result = {"total_rows": len(rows)}
    for col in FLAG_COLUMNS:
        result[col] = sum(is_one(r.get(col)) for r in rows) if col in columns else "N/A"

    if path.name == "data-human.csv" and "target_affiliation" in columns:
        result["affiliation_counts"] = value_counts(rows, "target_affiliation")
    else:
        result["affiliation_counts"] = None
    return result


def print_table(headers, rows):
    widths = {h: max(len(h), *(len(str(r.get(h, ""))) for r in rows)) for h in headers}
    print("  ".join(h.ljust(widths[h]) for h in headers))
    print("  ".join("-" * widths[h] for h in headers))
    for r in rows:
        print("  ".join(str(r.get(h, "")).ljust(widths[h]) for h in headers))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("root", nargs="?", default=".", help="Folder containing the country folders")
    parser.add_argument("-o", "--output", help="Optional path to save the results as CSV")
    args = parser.parse_args()

    root = Path(args.root)
    country_dirs = sorted(d for d in root.iterdir() if d.is_dir() and not d.name.startswith("."))
    if not country_dirs:
        sys.exit(f"No folders found in {root.resolve()}")

    results = []
    for country in country_dirs:
        for filename in TARGET_FILES:
            csv_path = country / filename
            if not csv_path.is_file():
                print(f"!! Missing {csv_path}", file=sys.stderr)
                continue
            try:
                stats = analyse_file(csv_path)
            except Exception as e:  # keep going if one file is broken
                print(f"!! Could not read {csv_path}: {e}", file=sys.stderr)
                continue
            results.append({"country": country.name, "file": filename, **stats})

    if not results:
        sys.exit("No CSV files found.")

    # One column per target_affiliation value found in any data-human.csv
    all_values = set()
    for r in results:
        if r["affiliation_counts"]:
            all_values.update(r["affiliation_counts"])
    value_cols = [f"target_affiliation_{v}" for v in sorted(all_values, key=sort_key)]
    for r in results:
        counts = r.pop("affiliation_counts")
        for v, col in zip(sorted(all_values, key=sort_key), value_cols):
            r[col] = counts.get(v, 0) if counts is not None else ""

    headers = ["country", "file", "total_rows", "is_tfgbv", "is_target_wehrd", "is_hate_speech"]
    print_table(headers, results)

    human = [r for r in results if r["file"] == "data-human.csv"]
    if human and value_cols:
        print("\nRows per target_affiliation value (data-human.csv)")
        short = [{"country": r["country"], **{c.replace("target_affiliation_", ""): r[c] for c in value_cols}}
                 for r in human]
        print_table(["country"] + [c.replace("target_affiliation_", "") for c in value_cols], short)

    if args.output:
        with open(args.output, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=headers + value_cols)
            writer.writeheader()
            writer.writerows(results)
        print(f"\nSaved to {args.output}")


if __name__ == "__main__":
    main()