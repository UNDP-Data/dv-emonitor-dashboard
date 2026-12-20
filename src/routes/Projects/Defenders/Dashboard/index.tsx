import { DateRangePicker } from '@undp/design-system-react/DateRangePicker';
import { DropdownSelect } from '@undp/design-system-react/DropdownSelect';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { SegmentedControl } from '@undp/design-system-react/SegmentedControl';
import { Spacer } from '@undp/design-system-react/Spacer';
import { Switch } from '@undp/design-system-react/Switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@undp/design-system-react/Tabs';
import { A, H3, H5, H6, P } from '@undp/design-system-react/Typography';
import { useState } from 'react';
import { AFFILIATION } from '@/constants';
import { GeneralAnalysisDashboard } from './generalAnalysis';
import {
  useAnalysisType,
  useContainsHateSpeech,
  useFilterActions,
  useFromDate,
  useIsTFGBV,
  useSelectedAffiliation,
  useSelectedCountry,
  useToDate,
} from './store/filters.ts';
import { TFGBVAnalysisDashboard } from './tfgbvAnalysis';

export function Dashboard({ countryList }: { countryList: { value: string; label: string }[] }) {
  const selectedCountry = useSelectedCountry();
  const analysisType = useAnalysisType();
  const fromDate = useFromDate();
  const toDate = useToDate();
  const containsHateSpeech = useContainsHateSpeech();
  const isTFGBV = useIsTFGBV();
  const selectedAffiliation = useSelectedAffiliation();
  const {
    setAnalysisType,
    setContainsHateSpeech,
    setIsTFGBV,
    setSelectedAffiliation,
    setSelectedCountry,
    setFromDate,
    setToDate,
  } = useFilterActions();
  const [tab, setTab] = useState('general analysis');
  return (
    <>
      <H5>Data Explorer</H5>
      <div className='flex items-center gap-2'>
        <H3 marginBottom='none'>Explore data for</H3>
        <DropdownSelect
          variant='light'
          value={selectedCountry}
          onChange={(v) => setSelectedCountry(v as { label: string; value: string })}
          options={countryList}
          isSearchable={false}
          classNames={{
            container: () => 'inline-block',
            control: () =>
              'inline-flex items-center gap-1.5 cursor-pointer bg-transparent! border-0! shadow-none! p-0!',
            valueContainer: () => 'p-0!',
            singleValue: () =>
              'text-h3-xs md:text-h3-sm lg:text-h3 font-bold text-secondary! underline decoration-dotted decoration-2 underline-offset-3 overflow-visible',
            input: () => 'text-h3-xs md:text-h3-sm lg:text-h3 font-bold text-secondary!',
            indicatorSeparator: () => 'hidden',
          }}
        />
      </div>
      <Spacer size='xl' />
      <div className='flex gap-8'>
        {/*
        <P size='base'>
          <strong>Data collection period:</strong>
        </P>
        <P size='base'>
          <strong>Human vetting performed by:</strong>
        </P>
        */}
        <P size='base'>
          <A target='_blank' href='/Methodology.pdf' className='font-bold'>
            About the methodology
          </A>
        </P>
      </div>
      <Spacer size='2xl' />
      <Grid
        gap='16px'
        noOfCol={{
          base: 1,
          xl: 4,
          '2xl': 5,
          sm: 1,
        }}
      >
        <GridItem noOfColSpan={1}>
          <div className='sticky top-10 bg-background p-4'>
            <div className='flex justify-between'>
              <div className='flex gap-4'>
                <H6 marginBottom='none' className='mt-1'>
                  Filter data
                </H6>
              </div>
            </div>
            <Spacer size='lg' />
            <div className='flex w-full flex-col flex-wrap items-center gap-4'>
              <div className='w-full'>
                <P size='sm' marginBottom='3xs'>
                  Type of analysis
                </P>
                <SegmentedControl
                  className='w-full'
                  classNames={{
                    items: 'grow',
                  }}
                  options={[
                    { value: 'ai', label: 'AI-assisted' },
                    { value: 'human', label: 'Human-validated' },
                  ]}
                  onValueChange={(val) => setAnalysisType(val as 'human' | 'ai')}
                  value={analysisType}
                  variant='light'
                />
              </div>
              <div className='w-full'>
                <P size='sm' marginBottom='3xs'>
                  Date
                </P>
                <DateRangePicker
                  inputSize='base'
                  numberOfMonths={2}
                  rounded='base'
                  variant='light'
                  value={{ from: fromDate, to: toDate }}
                  onValueChange={(d) => {
                    setFromDate(d.from);
                    setToDate(d.to);
                  }}
                />
              </div>
              <div className='flex w-full items-center justify-between'>
                <P size='sm' marginBottom='none'>
                  Contains hate speech (only applicable for AI)
                </P>
                <Switch
                  size='small'
                  checked={containsHateSpeech}
                  disabled={analysisType === 'human'}
                  onCheckedChange={(checked) => setContainsHateSpeech(checked)}
                />
              </div>
              <div className='flex w-full items-center justify-between'>
                <P size='sm' marginBottom='3xs'>
                  TFGBV related (only applicable for general analysis)
                </P>
                <Switch
                  size='small'
                  checked={isTFGBV}
                  disabled={tab === 'tfgbv analysis'}
                  onCheckedChange={(checked) => setIsTFGBV(checked)}
                />
              </div>
              <div className='w-full'>
                <P size='sm' marginBottom='3xs'>
                  Affiliation of the targeted person
                </P>
                <DropdownSelect
                  options={AFFILIATION.map((d) => ({ value: d, label: d }))}
                  value={selectedAffiliation}
                  onChange={(v) => setSelectedAffiliation(v as { label: string; value: string }[])}
                  isSearchable={false}
                  isClearable
                  placeholder='Select an affiliation'
                  variant='light'
                  showCheck
                  isMulti
                  isDisabled={selectedCountry.value === 'IRQ' && analysisType === 'ai'}
                />
              </div>
            </div>
          </div>
        </GridItem>
        <GridItem
          noOfColSpan={{
            base: 1,
            xl: 3,
            '2xl': 4,
            sm: 1,
          }}
        >
          <Tabs
            color='primary'
            defaultValue='general analysis'
            value={tab}
            className='pl-0!'
            onValueChange={(d) => {
              setTab(d);
            }}
          >
            <TabsList className='pl-0!'>
              <TabsTrigger value='general analysis'>General analysis</TabsTrigger>
              <TabsTrigger value='tfgbv analysis'>TFGBV analysis</TabsTrigger>
            </TabsList>
            <TabsContent value='general analysis'>
              <GeneralAnalysisDashboard />
            </TabsContent>
            <TabsContent value='tfgbv analysis'>
              <TFGBVAnalysisDashboard />
            </TabsContent>
          </Tabs>
        </GridItem>
      </Grid>
    </>
  );
}
