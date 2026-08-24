import {lazy,Suspense,type ComponentType,type ReactNode} from 'react';
const toolModules=import.meta.glob(['./*.tsx','!./*.test.tsx','!./Lesson*.tsx','!./ReadingProgress.tsx']);
const load=(name:string)=>lazy(async()=>{const importer=toolModules[`./${name}.tsx`];if(!importer)throw new Error(`Unknown lesson tool: ${name}`);const module=await importer() as Record<string,ComponentType>;return{default:module[name]}});
const BenchmarkDiagram=load('BenchmarkDiagram'),CashFlowTimeline=load('CashFlowTimeline'),CompoundingFrequencyExplorer=load('CompoundingFrequencyExplorer'),TVMCalculator=load('TVMCalculator'),DescriptiveStatisticsCalculator=load('DescriptiveStatisticsCalculator'),DistributionShapeExplorer=load('DistributionShapeExplorer'),ProbabilityTreeExplorer=load('ProbabilityTreeExplorer'),TwoAssetPortfolioCalculator=load('TwoAssetPortfolioCalculator'),DistributionExplorer=load('DistributionExplorer'),ZScoreProbabilityCalculator=load('ZScoreProbabilityCalculator'),BinomialProbabilityCalculator=load('BinomialProbabilityCalculator'),ConfidenceIntervalCalculator=load('ConfidenceIntervalCalculator'),SamplingMethodExplorer=load('SamplingMethodExplorer'),HypothesisTestDecisionTool=load('HypothesisTestDecisionTool'),PValueExplorer=load('PValueExplorer'),ErrorTradeoffExplorer=load('ErrorTradeoffExplorer'),CorrelationScatterplotExplorer=load('CorrelationScatterplotExplorer'),SimpleRegressionCalculator=load('SimpleRegressionCalculator'),RegressionOutputInterpreter=load('RegressionOutputInterpreter'),MonteCarloPortfolioSimulator=load('MonteCarloPortfolioSimulator'),BootstrapExplorer=load('BootstrapExplorer'),ScenarioSensitivityStressExplorer=load('ScenarioSensitivityStressExplorer'),ConfusionMatrixExplorer=load('ConfusionMatrixExplorer'),BiasLeakageScenarioTrainer=load('BiasLeakageScenarioTrainer'),ModelEvaluationExplorer=load('ModelEvaluationExplorer'),GenerativeAIRiskExplorer=load('GenerativeAIRiskExplorer'),MarketStructureSupplyExplorer=load('MarketStructureSupplyExplorer'),BreakevenShutdownExplorer=load('BreakevenShutdownExplorer'),ConcentrationMeasureExplorer=load('ConcentrationMeasureExplorer'),BusinessCycleIndicatorTimeline=load('BusinessCycleIndicatorTimeline'),CreditCycleExplorer=load('CreditCycleExplorer'),FiscalMultiplierExplorer=load('FiscalMultiplierExplorer'),FiscalPolicyStanceComparator=load('FiscalPolicyStanceComparator'),MonetaryTransmissionExplorer=load('MonetaryTransmissionExplorer'),CentralBankTargetingComparator=load('CentralBankTargetingComparator'),GeopoliticalRiskScenarioMap=load('GeopoliticalRiskScenarioMap'),TradeRestrictionWelfareDiagram=load('TradeRestrictionWelfareDiagram'),TradingBlocComparator=load('TradingBlocComparator'),FXQuoteAndRegimeExplorer=load('FXQuoteAndRegimeExplorer'),CrossRateAndForwardRateCalculator=load('CrossRateAndForwardRateCalculator'),FSAFrameworkNavigator=load('FSAFrameworkNavigator'),IncomeStatementEPSExplorer=load('IncomeStatementEPSExplorer'),RevenueExpenseRecognitionClassifier=load('RevenueExpenseRecognitionClassifier'),CommonSizeBalanceSheetBuilder=load('CommonSizeBalanceSheetBuilder'),FinancialInstrumentAndIntangibleDisclosureExplorer=load('FinancialInstrumentAndIntangibleDisclosureExplorer'),FinancialStatementLinkageExplorer=load('FinancialStatementLinkageExplorer'),DirectIndirectCashFlowTrainer=load('DirectIndirectCashFlowTrainer'),FreeCashFlowCoverageCalculator=load('FreeCashFlowCoverageCalculator'),InventoryMethodComparator=load('InventoryMethodComparator'),LowerCostNrvTrainer=load('LowerCostNrvTrainer'),LongLivedAssetImpairmentTrainer=load('LongLivedAssetImpairmentTrainer'),LeaseMeasurementExplorer=load('LeaseMeasurementExplorer'),PensionStockCompExplorer=load('PensionStockCompExplorer'),DeferredTaxExplorer=load('DeferredTaxExplorer'),TaxRateReconciliationAnalyzer=load('TaxRateReconciliationAnalyzer'),FinancialReportingRedFlagAnalyzer=load('FinancialReportingRedFlagAnalyzer'),AccountingBiasImpactExplorer=load('AccountingBiasImpactExplorer');

const PortfolioAllocationExplorer=load('PortfolioAllocationExplorer'),IntegratedRatioRelationshipDashboard=load('IntegratedRatioRelationshipDashboard'),DuPontRoeDecompositionExplorer=load('DuPontRoeDecompositionExplorer'),LinkedFinancialStatementForecastBuilder=load('LinkedFinancialStatementForecastBuilder'),ForecastAssumptionScenarioExplorer=load('ForecastAssumptionScenarioExplorer'),OrganizationalFormComparator=load('OrganizationalFormComparator'),PublicPrivateTransitionMap=load('PublicPrivateTransitionMap'),StakeholderClaimPriorityExplorer=load('StakeholderClaimPriorityExplorer'),ESGRiskOpportunityClassifier=load('ESGRiskOpportunityClassifier'),GovernanceConflictClassifier=load('GovernanceConflictClassifier'),GovernanceRiskBenefitMatrix=load('GovernanceRiskBenefitMatrix'),WorkingCapitalCycleTrainer=load('WorkingCapitalCycleTrainer'),LiquiditySourceDragPullExplorer=load('LiquiditySourceDragPullExplorer'),NPVIRRComparisonTool=load('NPVIRRComparisonTool'),RealOptionDecisionExplorer=load('RealOptionDecisionExplorer'),CostOfCapitalBuilder=load('CostOfCapitalBuilder'),CapitalStructureMMExplorer=load('CapitalStructureMMExplorer'),BusinessModelPricingClassifier=load('BusinessModelPricingClassifier');
const EquityInstrumentFeatureComparator=load('EquityInstrumentFeatureComparator');
const JurisdictionClassVotingExplorer=load('JurisdictionClassVotingExplorer');
const EquityIssuanceVenueLiquidityLab=load('EquityIssuanceVenueLiquidityLab');
const EquityReturnSourceLab=load('EquityReturnSourceLab');
const EquityValuationBuildingBlocksLab=load('EquityValuationBuildingBlocksLab');
const DcfGrowthPreferredValuationLab=load('DcfGrowthPreferredValuationLab');
const RelativeValueMultiplesLab=load('RelativeValueMultiplesLab');
const FinancialStatementForecastLab=load('FinancialStatementForecastLab');
const IndustryAnalysisLab=load('IndustryAnalysisLab');
const CompanyAnalysisLab=load('CompanyAnalysisLab');
function toolsFor(lessonId:string):ReactNode{
 switch(lessonId){
  case'equity-01-equity-instrument-features':return <EquityInstrumentFeatureComparator/>;
  case'equity-02-equity-jurisdictions-classes-and-the-voting-process':return <JurisdictionClassVotingExplorer/>;
  case'equity-03-equity-issuance-and-trading':return <EquityIssuanceVenueLiquidityLab/>;
  case'equity-04-sources-of-equity-returns':return <EquityReturnSourceLab/>;
  case'equity-05-introduction-to-equity-valuation':return <EquityValuationBuildingBlocksLab/>;
  case'equity-06-discounted-cash-flow-dcf-and-growth-models':return <DcfGrowthPreferredValuationLab/>;
  case'equity-07-relative-value-equity-valuation-approaches':return <RelativeValueMultiplesLab/>;
  case'equity-08-financial-statement-forecasting-in-equity-valuation':return <FinancialStatementForecastLab/>;
  case'equity-09-industry-and-competitive-analysis':return <IndustryAnalysisLab/>;
  case'equity-10-company-analysis-past-present-and-future':return <CompanyAnalysisLab/>;
  case'quant-benchmarking-03':return <BenchmarkDiagram/>;
  case'economics-firm-market-01':return <><MarketStructureSupplyExplorer/><BreakevenShutdownExplorer/><ConcentrationMeasureExplorer/></>;
  case'economics-02-understanding-business-cycles':return <><BusinessCycleIndicatorTimeline/><CreditCycleExplorer/></>;
  case'economics-03-fiscal-policy':return <><FiscalMultiplierExplorer/><FiscalPolicyStanceComparator/></>;
  case'economics-04-monetary-policy':return <><MonetaryTransmissionExplorer/><CentralBankTargetingComparator/></>;
  case'economics-05-introduction-to-geopolitics':return <GeopoliticalRiskScenarioMap/>;
  case'economics-06-international-trade':return <><TradeRestrictionWelfareDiagram/><TradingBlocComparator/></>;
  case'economics-07-capital-flows-and-the-fx-market':return <FXQuoteAndRegimeExplorer/>;
  case'economics-08-exchange-rate-calculations':return <CrossRateAndForwardRateCalculator/>;
  case'fsa-01-introduction-to-financial-statement-analysis':return <FSAFrameworkNavigator/>;
  case'fsa-02-analyzing-income-statements':return <><IncomeStatementEPSExplorer/><RevenueExpenseRecognitionClassifier/></>;
  case'fsa-03-analyzing-balance-sheets':return <><CommonSizeBalanceSheetBuilder/><FinancialInstrumentAndIntangibleDisclosureExplorer/></>;
  case'fsa-04-analyzing-statements-of-cash-flows-i':return <><FinancialStatementLinkageExplorer/><DirectIndirectCashFlowTrainer/></>;
  case'fsa-05-analyzing-statements-of-cash-flows-ii':return <FreeCashFlowCoverageCalculator/>;
  case'fsa-06-analysis-of-inventories':return <><InventoryMethodComparator/><LowerCostNrvTrainer/></>;
  case'fsa-07-analysis-of-long-term-assets':return <LongLivedAssetImpairmentTrainer/>;
  case'fsa-08-topics-in-long-term-liabilities-and-equity':return <><LeaseMeasurementExplorer/><PensionStockCompExplorer/></>;
  case'fsa-09-analysis-of-income-taxes':return <><DeferredTaxExplorer/><TaxRateReconciliationAnalyzer/></>;
  case'fsa-10-financial-reporting-quality':return <><FinancialReportingRedFlagAnalyzer/><AccountingBiasImpactExplorer/></>;
  case'fsa-11-financial-analysis-techniques':return <><IntegratedRatioRelationshipDashboard/><DuPontRoeDecompositionExplorer/></>;
  case'fsa-12-introduction-to-financial-statement-modeling':return <><LinkedFinancialStatementForecastBuilder/><ForecastAssumptionScenarioExplorer/></>;
  case'corporate-issuers-01-organizational-forms-corporate-issuer-features-and-ownership':return <><OrganizationalFormComparator/><PublicPrivateTransitionMap/></>;
  case'corporate-issuers-02-investors-and-other-stakeholders':return <><StakeholderClaimPriorityExplorer/><ESGRiskOpportunityClassifier/></>;
  case'corporate-issuers-03-corporate-governance-conflicts-mechanisms-risks-and-benefits':return <><GovernanceConflictClassifier/><GovernanceRiskBenefitMatrix/></>;
  case'corporate-issuers-04-working-capital-and-liquidity':return <><WorkingCapitalCycleTrainer/><LiquiditySourceDragPullExplorer/></>;
  case'corporate-issuers-05-capital-investments-and-capital-allocation':return <><NPVIRRComparisonTool/><RealOptionDecisionExplorer/></>;
  case'corporate-issuers-06-capital-structure':return <><CostOfCapitalBuilder/><CapitalStructureMMExplorer/></>;
  case'corporate-issuers-07-business-models':return <BusinessModelPricingClassifier/>;
  case'quant-tvm-04':return <><TVMCalculator/><CashFlowTimeline/><CompoundingFrequencyExplorer/></>;
  case'quant-statistics-05':return <><DistributionShapeExplorer/><DescriptiveStatisticsCalculator/></>;
  case'quant-probability-06':return <><ProbabilityTreeExplorer/><DistributionExplorer/><ZScoreProbabilityCalculator/><BinomialProbabilityCalculator/></>;
  case'quant-distributions-07':return <><TwoAssetPortfolioCalculator/><PortfolioAllocationExplorer/></>;
  case'quant-sampling-08':return <><ConfidenceIntervalCalculator/><SamplingMethodExplorer/></>;
  case'quant-hypothesis-09':return <><HypothesisTestDecisionTool/><PValueExplorer/><ErrorTradeoffExplorer/></>;
  case'quant-regression-10':return <><CorrelationScatterplotExplorer/><SimpleRegressionCalculator/><RegressionOutputInterpreter/></>;
  case'quant-simulation-11':return <><MonteCarloPortfolioSimulator/><BootstrapExplorer/><ScenarioSensitivityStressExplorer/></>;
  case'quant-data-ai-12':return <><ConfusionMatrixExplorer/><BiasLeakageScenarioTrainer/><ModelEvaluationExplorer/><GenerativeAIRiskExplorer/></>;
  default:return null;
 }
}
export function LessonInteractiveTools({lessonId}:{lessonId:string}){const tools=toolsFor(lessonId);return tools?<Suspense fallback={<p role="status" className="card mt-6">Loading learning tools…</p>}><div className="mt-6 space-y-6">{tools}</div></Suspense>:null}
