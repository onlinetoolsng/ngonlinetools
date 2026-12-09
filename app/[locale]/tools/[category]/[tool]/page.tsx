// 📁 app/[locale]/tools/[category]/[tool]/page.tsx
import type { ComponentType } from 'react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { TOOLS, getToolBySlug } from '@/lib/registry/tools'
import { CATEGORIES, getCategoryBadgeClass } from '@/lib/registry/categories'
import {
  generateToolSchema,
  generateArticleSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from '@/lib/schema/schemas'
import { getToolTranslation } from '@/lib/supabase/queries'
import { SchemaOrg } from '@/components/seo/SchemaOrg'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { BackButton } from '@/components/layout/BackButton'
import { ToolWrapper } from '@/components/tools/ToolWrapper'
import { ReviewedBy } from '@/components/seo/ReviewedBy'
import { ContentDisclaimer } from '@/components/seo/ContentDisclaimer'
import { KeyTakeaways } from '@/components/seo/KeyTakeaways'
import { SourcesAndMethod } from '@/components/seo/SourcesAndMethod'
import { disclaimerKindForCategory } from '@/lib/site/people'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import AdUnit from '@/components/ads/AdUnit'
import { AD_SLOTS } from '@/components/ads/slots'
import { RelatedContent } from '@/components/layout/RelatedContent'
import { getToolIcon } from '@/lib/utils/toolIcons'
import { localePath, localizedUrl } from '@/lib/i18n/paths'
import BlogMarkdownRenderer from '@/components/BlogMarkdownRenderer'

// ─── Constants ────────────────────────────────────────────────────────────────
// (category badge styling now comes from lib/registry/categories.ts,
// tool display names now come from lib/utils/toolNames.ts)

// ─── Types ────────────────────────────────────────────────────────────────────

type Params = { locale: string; category: string; tool: string }

// ─── Route config ─────────────────────────────────────────────────────────────

export const revalidate = 2592000

// ─── Static params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const locales = ['en']
  return TOOLS.flatMap(tool =>
    locales.map(locale => ({
      locale,
      category: tool.category,
      tool:     tool.slug,
    }))
  )
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { locale, category, tool: toolSlug } = await params
  setRequestLocale(locale)

  let toolContent
  try {
    toolContent = await getToolTranslation(toolSlug, locale)
  } catch {
    return {}
  }
  if (!toolContent) return {}

  const BASE_URL = 'https://www.toolbase.com.ng'
  const url      = localizedUrl(locale, `/tools/${category}/${toolSlug}`)

  // Keep the page title inside the ~60 character window search results show:
  // add the brand suffix only when it still fits.
  const withBrand = `${toolContent.title} | ToolBase`
  const pageTitle = withBrand.length <= 65 ? withBrand : toolContent.title
  const keywords  = toolContent.keywords && toolContent.keywords.length ? toolContent.keywords : undefined

  return {
    title:       pageTitle,
    description: toolContent.meta_description ?? toolContent.description ?? '',
    ...(keywords ? { keywords } : {}),
    authors: [{ name: 'ToolBase Editorial Team', url: `${BASE_URL}/about` }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title:       toolContent.title,
      description: toolContent.meta_description ?? toolContent.description ?? '',
      url,
      siteName: 'ToolBase',
      locale:   'en_NG',
      type:     'website' as const,
      images:   [{ url: `${BASE_URL}/og/tool-default.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card:        'summary_large_image' as const,
      title:       toolContent.title,
      description: toolContent.meta_description ?? toolContent.description ?? '',
      images:      [`${BASE_URL}/og/tool-default.png`],
    },
    robots: { index: true, follow: true },
  }
}

async function loadToolComponent(toolSlug: string): Promise<ComponentType<{ locale: string }> | null> {
  try {
    switch (toolSlug) {
      // ── Add new tool cases here as they are built ──
      case 'google-content-quality-checker': {
        const { default: ContentQualityChecker } = await import('@/components/tools/ContentQualityChecker')
        return ContentQualityChecker
      }
      case 'ghana-bece-grade-calculator': {
        const { default: GhanaBeceAggregateCalculator } = await import('@/components/tools/GhanaBeceAggregateCalculator')
        return GhanaBeceAggregateCalculator
      }
      case 'ghana-susu-savings-calculator': {
        const { default: GhanaSusuCalculator } = await import('@/components/tools/GhanaSusuCalculator')
        return GhanaSusuCalculator
      }
      case 'ghana-bride-price-calculator': {
        const { default: GhanaBridePriceCalculator } = await import('@/components/tools/GhanaBridePriceCalculator')
        return GhanaBridePriceCalculator
      }
      case 'ghana-land-size-converter': {
        const { default: GhanaLandSizeConverter } = await import('@/components/tools/GhanaLandSizeConverter')
        return GhanaLandSizeConverter
      }
      case 'ghana-fuel-cost-calculator': {
        const { default: GhanaFuelCostCalculator } = await import('@/components/tools/GhanaFuelCostCalculator')
        return GhanaFuelCostCalculator
      }
      case 'south-africa-bond-repayment-calculator': {
        const { SouthAfricaBondRepaymentCalculator } = await import('@/components/tools/SouthAfricaBondRepaymentCalculator')
        return SouthAfricaBondRepaymentCalculator
      }
      case 'kenya-rent-deposit-house-hunting-budget-calculator': {
        const { KenyaRentDepositBudgetCalculator } = await import('@/components/tools/KenyaRentDepositBudgetCalculator')
        return KenyaRentDepositBudgetCalculator
      }
      case 'kenya-bride-price-calculator': {
        const { KenyaBridePriceCalculator } = await import('@/components/tools/KenyaBridePriceCalculator')
        return KenyaBridePriceCalculator
      }
      case 'kenya-mpesa-transaction-cost-calculator': {
        const { KenyaMpesaChargesCalculator } = await import('@/components/tools/KenyaMpesaChargesCalculator')
        return KenyaMpesaChargesCalculator
      }
      case 'kenya-kcse-mean-grade-calculator': {
        const { KCSEMeanGradeCalculator } = await import('@/components/tools/KCSEMeanGradeCalculator')
        return KCSEMeanGradeCalculator
      }
      case 'kenya-land-size-converter': {
        const { KenyaLandSizeConverter } = await import('@/components/tools/KenyaLandSizeConverter')
        return KenyaLandSizeConverter
      }
      case 'kenya-payroll-net-pay-payslip-calculator': {
        const { KenyaPayrollNetPayCalculator } = await import('@/components/tools/KenyaPayrollNetPayCalculator')
        return KenyaPayrollNetPayCalculator
      }
      case 'south-africa-pregnancy-due-date-calculator': {
        const mod = await import('@/components/tools/SouthAfricaPregnancyDueDateCalculator')
        return mod.default
      }
      case 'south-africa-solar-payback-calculator': {
        const mod = await import('@/components/tools/SouthAfricaSolarPaybackCalculator')
        return mod.default
      }
      case 'south-africa-lobola-budget-planner': {
        const mod = await import('@/components/tools/SouthAfricaLobolaBudgetPlanner')
        return mod.default
      }
      case 'south-africa-matric-aps-calculator': {
        const mod = await import('@/components/tools/SouthAfricaMatricApsCalculator')
        return mod.default
      }
      case 'south-africa-ovulation-calculator': {
        const mod = await import('@/components/tools/SouthAfricaOvulationCalculator')
        return mod.default
      }
      case 'egypt-net-salary-tax-calculator': {
        const { EgyptNetSalaryTaxCalculator } = await import('@/components/tools/EgyptNetSalaryTaxCalculator')
        return EgyptNetSalaryTaxCalculator
      }
      case 'south-africa-vat-calculator': {
        const mod = await import('@/components/tools/SouthAfricaVatCalculator')
        return mod.default
      }
      case 'kenya-vat-calculator': {
        const mod = await import('@/components/tools/KenyaVatCalculator')
        return mod.default
      }
      case 'ghana-vat-calculator': {
        const mod = await import('@/components/tools/GhanaVatCalculator')
        return mod.default
      }
      case 'egypt-vat-calculator': {
        const mod = await import('@/components/tools/EgyptVatCalculator')
        return mod.default
      }
      case 'rwanda-vat-calculator': {
        const mod = await import('@/components/tools/RwandaVatCalculator')
        return mod.default
      }
      case 'uganda-vat-calculator': {
        const mod = await import('@/components/tools/UgandaVatCalculator')
        return mod.default
      }
      case 'ethiopia-vat-calculator': {
        const mod = await import('@/components/tools/EthiopiaVatCalculator')
        return mod.default
      }
      case 'tanzania-vat-calculator': {
        const mod = await import('@/components/tools/TanzaniaVatCalculator')
        return mod.default
      }
      case 'zambia-vat-calculator': {
        const mod = await import('@/components/tools/ZambiaVatCalculator')
        return mod.default
      }
      case 'morocco-vat-calculator': {
        const mod = await import('@/components/tools/MoroccoVatCalculator')
        return mod.default
      }
      case 'south-africa-uif-calculator': {
        const { SouthAfricaUIFCalculator } = await import('@/components/tools/SouthAfricaUIFCalculator')
        return SouthAfricaUIFCalculator
      }
      case 'south-africa-13th-cheque-bonus-tax-calculator': {
        const { SouthAfrica13thChequeBonusTaxCalculator } = await import('@/components/tools/SouthAfrica13thChequeBonusTaxCalculator')
        return SouthAfrica13thChequeBonusTaxCalculator
      }
      case 'south-africa-provident-fund-retirement-withdrawal-tax-calculator': {
        const { SouthAfricaProvidentFundRetirementWithdrawalTaxCalculator } = await import('@/components/tools/SouthAfricaProvidentFundRetirementWithdrawalTaxCalculator')
        return SouthAfricaProvidentFundRetirementWithdrawalTaxCalculator
      }
      case 'ghana-paye-income-tax-calculator': {
        const { GhanaPayeIncomeTaxCalculator } = await import('@/components/tools/GhanaPayeIncomeTaxCalculator')
        return GhanaPayeIncomeTaxCalculator
      }
      case 'ghana-ssnit-contribution-pension-calculator': {
        const mod = await import('@/components/tools/GhanaSSNITCalculator')
        return mod.default
      }
      case 'ghana-business-registration-cost-calculator': {
        const mod = await import('@/components/tools/GhanaBusinessRegistrationCostCalculator')
        return mod.default
      }
      case 'salary-calculator': {
        const { SalaryCalculator } = await import('@/components/tools/SalaryCalculator')
        return SalaryCalculator
      }
      case 'vat-calculator': {
        const { VATCalculator } = await import('@/components/tools/VATCalculator')
        return VATCalculator
      }
      case 'company-income-tax-calculator': {
        const { CITCalculator } = await import('@/components/tools/CITCalculator')
        return CITCalculator
      }
      case 'nigeria-emergency-fund-insurance-calculator': {
        const { default: NigeriaEmergencyFundInsuranceCalculator } = await import('@/components/tools/NigeriaEmergencyFundInsuranceCalculator')
        return NigeriaEmergencyFundInsuranceCalculator
      }
      case 'poultry-farm-startup-break-even-calculator': {
        const { default: PoultryFarmStartupCalculator } = await import('@/components/tools/PoultryFarmStartupCalculator')
        return PoultryFarmStartupCalculator
      }
      case 'nigeria-catfish-farming-break-even-calculator': {
        const { default: NigeriaCatfishFarmingBreakEvenCalculator } = await import('@/components/tools/agriculture/NigeriaCatfishFarmingBreakEvenCalculator')
        return NigeriaCatfishFarmingBreakEvenCalculator
      }
      case 'tithe-calculator': {
        const { TitheCalculator } = await import('@/components/tools/TitheCalculator')
        return TitheCalculator
      }
      case 'net-worth-calculator': {
        const { NigeriaNetWorthCalculator } = await import('@/components/tools/NigeriaNetWorthCalculator')
        return NigeriaNetWorthCalculator
      }
      case 'pension-calculator': {
        const { PensionCalculator } = await import('@/components/tools/PensionCalculator')
        return PensionCalculator
      }
      case 'nigeria-employee-total-cost-calculator': {
        const { NigeriaEmployeeTotalCostCalculator } = await import('@/components/tools/NigeriaEmployeeTotalCostCalculator')
        return NigeriaEmployeeTotalCostCalculator
      }
      case 'nigeria-construction-cost-estimator': {
        const { NigeriaConstructionCostEstimator } = await import('@/components/tools/NigeriaConstructionCostEstimator')
        return NigeriaConstructionCostEstimator
      }
      case 'investment-returns-calculator': {
        const { InvestmentReturnsCalculator } = await import('@/components/tools/InvestmentReturnsCalculator')
        return InvestmentReturnsCalculator
      }
      case 'nigeria-retirement-planner': {
       const { NigeriaRetirementPlanner } = await import('@/components/tools/NigeriaRetirementPlanner')
     return NigeriaRetirementPlanner
     }
      case 'savings-goal-planner': {
      const { SavingsGoalPlanner } = await import('@/components/tools/SavingsGoalPlanner')
     return SavingsGoalPlanner
      }
      case 'loan-repayment-calculator': {
        const { NigeriaLoanCalculator } = await import('@/components/tools/NigeriaLoanCalculator')
        return NigeriaLoanCalculator
      }
      case 'nigeria-crypto-vs-traditional-comparator': {
        const { default: NigeriaCryptoVsTraditionalComparator } = await import('@/components/tools/NigeriaCryptoVsTraditionalComparator')
        return NigeriaCryptoVsTraditionalComparator
      }
      case 'nigeria-stock-portfolio-tracker': {
        const { default: NigeriaStockPortfolioTracker } = await import('@/components/tools/NigeriaStockPortfolioTracker')
        return NigeriaStockPortfolioTracker
      }
      case 'nigeria-paye-tax-calculator': {
        const { NigeriaPAYETaxCalculator } = await import('@/components/tools/NigeriaPAYETaxCalculator')
        return NigeriaPAYETaxCalculator
      }
      case 'south-africa-paye-tax-calculator': {
        const { SouthAfricaPAYETaxCalculator } = await import('@/components/tools/SouthAfricaPAYETaxCalculator')
        return SouthAfricaPAYETaxCalculator
      }
      case 'nigeria-wht-rate-checker': {
        const { NigeriaWHTChecker } = await import('@/components/tools/NigeriaWHTChecker')
        return NigeriaWHTChecker
      }
      case 'contractor-vs-employee-classifier': {
  const { ContractorVsEmployeeClassifier } = await import('@/components/tools/ContractorVsEmployeeClassifier')
  return ContractorVsEmployeeClassifier
   }
      case 'nigeria-wht-simulator': {
        const { NigeriaWHTSimulator } = await import('@/components/tools/NigeriaWHTSimulator')
        return NigeriaWHTSimulator
      }
      case 'nigeria-rent-relief-deductions-optimizer': {
        const { NigeriaRentReliefDeductionsOptimizer } = await import('@/components/tools/NigeriaRentReliefDeductionsOptimizer')
        return NigeriaRentReliefDeductionsOptimizer
      }
      case 'multi-source-income-tax-calculator': {
        const { MultiSourceIncomeTaxCalculator } = await import('@/components/tools/MultiSourceIncomeTaxCalculator')
        return MultiSourceIncomeTaxCalculator
      }
      case 'effective-tax-rate-simulator': {
        const { EffectiveTaxRateSimulator } = await import('@/components/tools/EffectiveTaxRateSimulator')
        return EffectiveTaxRateSimulator
      }
      case 'nigeria-budget-creator-tracker': {
     const { default: NigeriaBudgetTracker } = await import('@/components/tools/NigeriaBudgetTracker')
     return NigeriaBudgetTracker
      }
      case 'nigeria-freelancer-sme-tax-estimator': {
        const { NigeriaFreelancerSMETaxEstimator } = await import('@/components/tools/NigeriaFreelancerSMETaxEstimator')
        return NigeriaFreelancerSMETaxEstimator
      }
      case 'capital-gains-tax-calculator': {
        const { CapitalGainsTaxCalculator } = await import('@/components/tools/CapitalGainsTaxCalculator')
        return CapitalGainsTaxCalculator
      }
      case 'import-duty-clearance-estimator': {
      const { default: NigeriaImportDutyEstimator } = await import('@/components/tools/NigeriaImportDutyEstimator')
      return NigeriaImportDutyEstimator
     }
      case 'nigeria-cac-annual-returns-compliance-checker': {
        const { CACAnnualReturnsComplianceChecker } = await import('@/components/tools/CACAnnualReturnsComplianceChecker')
        return CACAnnualReturnsComplianceChecker
      }
        case 'farm-input-fertilizer-cost-calculator': {
       const { default: FarmInputFertilizerCalculator } = await import('@/components/tools/FarmInputFertilizerCalculator')
      return FarmInputFertilizerCalculator
      }
      case 'cac-business-name-generator': {
       const { default: CACBusinessNameGenerator } = await import('@/components/tools/CACBusinessNameGenerator')
      return CACBusinessNameGenerator
     }
        case 'nigeria-invoice-generator': {
       const { default: NigeriaInvoiceGenerator } = await import('@/components/tools/NigeriaInvoiceGenerator')
       return NigeriaInvoiceGenerator
      }
      case 'startup-cost-break-even-analyzer': {
        const { NigeriaStartupBreakEvenAnalyzer } = await import('@/components/tools/NigeriaStartupBreakEvenAnalyzer')
        return NigeriaStartupBreakEvenAnalyzer
      }
      case 'nigeria-inflation-impact-simulator': {
        const { NigeriaInflationImpactSimulator } = await import('@/components/tools/NigeriaInflationImpactSimulator')
        return NigeriaInflationImpactSimulator
      }
      case 'nigeria-cac-registration-calculator': {
        const { NigeriaCACRegistrationCalculator } = await import('@/components/tools/NigeriaCACRegistrationCalculator')
        return NigeriaCACRegistrationCalculator
      }
      case 'nigeria-crop-yield-estimator': {
        const { default: NigeriaCropYieldEstimator } = await import('@/components/tools/NigeriaCropYieldEstimator')
        return NigeriaCropYieldEstimator
      }
      case 'nigeria-agro-land-planner': {
        const { default: NigeriaAgroLandPlanner } = await import('@/components/tools/NigeriaAgroLandPlanner')
        return NigeriaAgroLandPlanner
      }
      case 'nigeria-payroll-runner': {
        const { default: NigeriaFullPayrollRunner } = await import('@/components/tools/NigeriaFullPayrollRunner')
        return NigeriaFullPayrollRunner
      }
      case 'nigeria-rental-yield-roi-calculator': {
        const { NigeriaRentalYieldROICalculator } = await import('@/components/tools/NigeriaRentalYieldROICalculator')
        return NigeriaRentalYieldROICalculator
      }
      case 'mortgage-nhf-affordability-calculator': {
        const { NigeriaMortgageNHFCalculator } = await import('@/components/tools/NigeriaMortgageNHFCalculator')
        return NigeriaMortgageNHFCalculator
      }
      case 'nigeria-payslip-generator': {
        const { default: NigeriaPayslipGenerator } = await import('@/components/tools/NigeriaPayslipGenerator')
        return NigeriaPayslipGenerator
      }
      case 'nigeria-scholarship-eligibility-matcher': {
        const { default: NigeriaScholarshipEligibilityMatcher } = await import('@/components/tools/NigeriaScholarshipEligibilityMatcher')
        return NigeriaScholarshipEligibilityMatcher
      }
      case 'islamic-prayer-times-by-lga': {
        const { IslamicPrayerTimesByLGA } = await import('@/components/tools/IslamicPrayerTimesByLGA')
        return IslamicPrayerTimesByLGA
      }
      case 'nigeria-hajj-umrah-budget-planner': {
        const { PilgrimageBudgetChecklist } = await import('@/components/tools/PilgrimageBudgetChecklist')
        return PilgrimageBudgetChecklist
      }
      case 'land-measurement-converter': {
        const { default: NigeriaLandMeasurementConverter } = await import('@/components/tools/NigeriaLandMeasurementConverter')
        return NigeriaLandMeasurementConverter
      }
      case 'nigeria-property-cost-breakdown': {
        const { default: NigeriaPropertyCostBreakdown } = await import('@/components/tools/NigeriaPropertyCostBreakdown')
        return NigeriaPropertyCostBreakdown
      }
      case 'jamb-aggregate-calculator': {
        const { default: JambAggregateCalculator } = await import('@/components/tools/JambAggregateCalculator')
        return JambAggregateCalculator
      }
      case 'university-cgpa-tracker': {
        const { default: NigeriaCGPATracker } = await import('@/components/tools/NigeriaCGPATracker')
        return NigeriaCGPATracker
      }
      case 'nigeria-passport-renewal-fee-calculator': {
        const { default: NigeriaPassportRenewalFeeCalculator } = await import('@/components/tools/NigeriaPassportRenewalFeeCalculator')
        return NigeriaPassportRenewalFeeCalculator
      }
      case 'nigeria-grasscutter-farming-calculator': {
        const { default: NigeriaGrasscutterFarmingCalculator } = await import('@/components/tools/NigeriaGrasscutterFarmingCalculator')
        return NigeriaGrasscutterFarmingCalculator
      }
      case 'nigeria-fgn-savings-bond-calculator': {
        const { default: NigeriaFgnSavingsBondCalculator } = await import('@/components/tools/NigeriaFgnSavingsBondCalculator')
        return NigeriaFgnSavingsBondCalculator
      }
      case 'kenya-kra-pin-registration-checklist': {
        const { default: KenyaKraPinRegistrationChecklist } = await import('@/components/tools/KenyaKraPinRegistrationChecklist')
        return KenyaKraPinRegistrationChecklist
      }
      case 'zambia-paye-napsa-payslip-calculator': {
        const { default: ZambiaPayeNapsaPayslipCalculator } = await import('@/components/tools/ZambiaPayeNapsaPayslipCalculator')
        return ZambiaPayeNapsaPayslipCalculator
      }
      case 'nigeria-rsa-contribution-tax-benefit-calculator': {
        const { default: NigeriaRsaContributionTaxBenefitCalculator } = await import('@/components/tools/NigeriaRsaContributionTaxBenefitCalculator')
        return NigeriaRsaContributionTaxBenefitCalculator
      }
      case 'fuel-price-litres-calculator': {
        const { default: FuelPriceLitresCalculator } = await import('@/components/tools/FuelPriceLitresCalculator')
        return FuelPriceLitresCalculator
      }
      case 'sole-proprietorship-vs-limited-company-selector': {
        const { default: SoleProprietorshipVsLimitedCompanySelector } = await import('@/components/tools/SoleProprietorshipVsLimitedCompanySelector')
        return SoleProprietorshipVsLimitedCompanySelector
      }
      case 'nigeria-disco-tariff-band-lookup': {
        const { default: NigeriaDiscoTariffBandLookup } = await import('@/components/tools/NigeriaDiscoTariffBandLookup')
        return NigeriaDiscoTariffBandLookup
      }
      case 'nigeria-bride-price-list-calculator': {
        const { default: NigeriaBridePriceListCalculator } = await import('@/components/tools/NigeriaBridePriceListCalculator')
        return NigeriaBridePriceListCalculator
      }
      case 'bride-price-africa-comparator': {
        const { default: BridePriceAfricaComparator } = await import('@/components/tools/BridePriceAfricaComparator')
        return BridePriceAfricaComparator
      }
      case 'south-africa-hospital-plan-vs-medical-aid': {
        const { default: SouthAfricaHospitalPlanVsMedicalAid } = await import('@/components/tools/SouthAfricaHospitalPlanVsMedicalAid')
        return SouthAfricaHospitalPlanVsMedicalAid
      }
      case 'nigeria-nhis-coverage-checker': {
        const { default: NigeriaNhisCoverageChecker } = await import('@/components/tools/NigeriaNhisCoverageChecker')
        return NigeriaNhisCoverageChecker
      }
      case 'nigeria-business-bank-account-checker': {
        const { default: NigeriaBusinessBankAccountChecker } = await import('@/components/tools/NigeriaBusinessBankAccountChecker')
        return NigeriaBusinessBankAccountChecker
      }
      case 'score-percentage-grade-calculator': {
        const { default: ScorePercentageGradeCalculator } = await import('@/components/tools/ScorePercentageGradeCalculator')
        return ScorePercentageGradeCalculator
      }
      case 'savings-challenge-calculator': {
        const { default: SavingsChallengeCalculator } = await import('@/components/tools/SavingsChallengeCalculator')
        return SavingsChallengeCalculator
      }
      case 'profit-margin-markup-calculator': {
        const { default: ProfitMarginMarkupCalculator } = await import('@/components/tools/ProfitMarginMarkupCalculator')
        return ProfitMarginMarkupCalculator
      }
      case 'nigeria-pos-business-profit-calculator': {
        const { default: NigeriaPosBusinessProfitCalculator } = await import('@/components/tools/NigeriaPosBusinessProfitCalculator')
        return NigeriaPosBusinessProfitCalculator
      }
      case 'nigeria-data-plan-cost-per-gb-comparer': {
        const { default: NigeriaDataPlanCostPerGbComparer } = await import('@/components/tools/NigeriaDataPlanCostPerGbComparer')
        return NigeriaDataPlanCostPerGbComparer
      }
      case 'nigeria-haulage-trip-cost-calculator': {
        const { default: NigeriaHaulageTripCostCalculator } = await import('@/components/tools/NigeriaHaulageTripCostCalculator')
        return NigeriaHaulageTripCostCalculator
      }
      case 'nigeria-appliance-electricity-cost-calculator': {
        const { default: NigeriaApplianceElectricityCostCalculator } = await import('@/components/tools/NigeriaApplianceElectricityCostCalculator')
        return NigeriaApplianceElectricityCostCalculator
      }
      case 'africa-time-zone-converter': {
        const { default: AfricaTimeZoneConverter } = await import('@/components/tools/AfricaTimeZoneConverter')
        return AfricaTimeZoneConverter
      }
      case 'gpa-percentage-scale-converter': {
        const { default: GpaPercentageScaleConverter } = await import('@/components/tools/GpaPercentageScaleConverter')
        return GpaPercentageScaleConverter
      }
      case 'usd-ngn-currency-converter': {
        const { default: UsdNgnCurrencyConverter } = await import('@/components/tools/UsdNgnCurrencyConverter')
        return UsdNgnCurrencyConverter
      }
      case 'nigeria-treasury-bill-calculator': {
        const { default: NigeriaTreasuryBillCalculator } = await import('@/components/tools/NigeriaTreasuryBillCalculator')
        return NigeriaTreasuryBillCalculator
      }
      case 'nigeria-bonus-tax-calculator': {
        const { default: NigeriaBonusTaxCalculator } = await import('@/components/tools/NigeriaBonusTaxCalculator')
        return NigeriaBonusTaxCalculator
      }
      case 'nigeria-multi-state-paye-allocator': {
        const { default: NigeriaMultiStatePayeAllocator } = await import('@/components/tools/NigeriaMultiStatePayeAllocator')
        return NigeriaMultiStatePayeAllocator
      }
      case 'nigeria-development-levy-calculator': {
        const { default: NigeriaDevelopmentLevyCalculator } = await import('@/components/tools/NigeriaDevelopmentLevyCalculator')
        return NigeriaDevelopmentLevyCalculator
      }
      case 'nigeria-crypto-tax-calculator': {
        const { default: NigeriaCryptoTaxCalculator } = await import('@/components/tools/NigeriaCryptoTaxCalculator')
        return NigeriaCryptoTaxCalculator
      }
      case 'nigeria-non-resident-tax-calculator': {
        const { default: NigeriaNonResidentTaxCalculator } = await import('@/components/tools/NigeriaNonResidentTaxCalculator')
        return NigeriaNonResidentTaxCalculator
      }
      case 'nigeria-nhf-contribution-calculator': {
        const { default: NigeriaNhfContributionCalculator } = await import('@/components/tools/NigeriaNhfContributionCalculator')
        return NigeriaNhfContributionCalculator
      }
      case 'kenya-nssf-contribution-calculator': {
        const { default: KenyaNssfContributionCalculator } = await import('@/components/tools/KenyaNssfContributionCalculator')
        return KenyaNssfContributionCalculator
      }
      case 'maternity-leave-pay-calculator': {
        const { default: MaternityLeavePayCalculator } = await import('@/components/tools/MaternityLeavePayCalculator')
        return MaternityLeavePayCalculator
      }
      case 'public-holiday-double-pay-calculator': {
        const { default: PublicHolidayDoublePayCalculator } = await import('@/components/tools/PublicHolidayDoublePayCalculator')
        return PublicHolidayDoublePayCalculator
      }
      case 'south-africa-srd-grant-eligibility-checker': {
        const { default: SouthAfricaSrdGrantEligibilityChecker } = await import('@/components/tools/SouthAfricaSrdGrantEligibilityChecker')
        return SouthAfricaSrdGrantEligibilityChecker
      }
      case 'south-africa-nsfas-eligibility-checker': {
        const { default: SouthAfricaNsfasEligibilityChecker } = await import('@/components/tools/SouthAfricaNsfasEligibilityChecker')
        return SouthAfricaNsfasEligibilityChecker
      }
      case 'nigeria-nelfund-eligibility-checker': {
        const { default: NigeriaNelfundEligibilityChecker } = await import('@/components/tools/NigeriaNelfundEligibilityChecker')
        return NigeriaNelfundEligibilityChecker
      }
      case 'uganda-paye-nssf-calculator': {
        const { default: UgandaPayeNssfCalculator } = await import('@/components/tools/UgandaPayeNssfCalculator')
        return UgandaPayeNssfCalculator
      }
      case 'sadaki-mahr-calculator': {
        const { default: SadakiMahrCalculator } = await import('@/components/tools/SadakiMahrCalculator')
        return SadakiMahrCalculator
      }
      case 'diyya-amount-calculator': {
        const { default: DiyyaAmountCalculator } = await import('@/components/tools/DiyyaAmountCalculator')
        return DiyyaAmountCalculator
      }
      case 'nigeria-drivers-licence-renewal-calculator': {
        const { default: NigeriaDriversLicenceRenewalCalculator } = await import('@/components/tools/NigeriaDriversLicenceRenewalCalculator')
        return NigeriaDriversLicenceRenewalCalculator
      }
      case 'vat-registration-threshold-checker': {
        const { default: VatRegistrationThresholdChecker } = await import('@/components/tools/VatRegistrationThresholdChecker')
        return VatRegistrationThresholdChecker
      }
      case 'ghana-nhis-renewal-fee-calculator': {
        const { default: GhanaNhisRenewalFeeCalculator } = await import('@/components/tools/GhanaNhisRenewalFeeCalculator')
        return GhanaNhisRenewalFeeCalculator
      }
      case 'ghana-cocoa-farming-profit-calculator': {
        const { default: GhanaCocoaFarmingProfitCalculator } = await import('@/components/tools/GhanaCocoaFarmingProfitCalculator')
        return GhanaCocoaFarmingProfitCalculator
      }
      case 'nigeria-agricultural-loan-finder': {
        const { default: NigeriaAgriculturalLoanFinder } = await import('@/components/tools/NigeriaAgriculturalLoanFinder')
        return NigeriaAgriculturalLoanFinder
      }
      case 'ghana-land-purchase-cost-breakdown': {
        const { default: GhanaLandPurchaseCostBreakdown } = await import('@/components/tools/GhanaLandPurchaseCostBreakdown')
        return GhanaLandPurchaseCostBreakdown
      }
      case 'nigeria-motor-insurance-premium-estimator': {
        const { default: NigeriaMotorInsurancePremiumEstimator } = await import('@/components/tools/NigeriaMotorInsurancePremiumEstimator')
        return NigeriaMotorInsurancePremiumEstimator
      }
      case 'nigeria-car-fuel-consumption-by-model': {
        const { default: NigeriaCarFuelConsumptionByModel } = await import('@/components/tools/NigeriaCarFuelConsumptionByModel')
        return NigeriaCarFuelConsumptionByModel
      }
      case 'nigeria-intercity-transport-fare-estimator': {
        const { default: NigeriaIntercityTransportFareEstimator } = await import('@/components/tools/NigeriaIntercityTransportFareEstimator')
        return NigeriaIntercityTransportFareEstimator
      }
      case 'nigeria-cgpa-degree-class-checker': {
        const { default: NigeriaCgpaDegreeClassChecker } = await import('@/components/tools/NigeriaCgpaDegreeClassChecker')
        return NigeriaCgpaDegreeClassChecker
      }
      case 'waec-neco-grade-calculator': {
        const { default: WaecNecoGradeCalculator } = await import('@/components/tools/WaecNecoGradeCalculator')
        return WaecNecoGradeCalculator
      }
      case 'nigeria-school-fees-true-cost-calculator': {
        const { default: NigeriaSchoolFeesTrueCostCalculator } = await import('@/components/tools/NigeriaSchoolFeesTrueCostCalculator')
        return NigeriaSchoolFeesTrueCostCalculator
      }
      case 'nigeria-student-loan-repayment-estimator': {
        const { default: NigeriaStudentLoanRepaymentEstimator } = await import('@/components/tools/NigeriaStudentLoanRepaymentEstimator')
        return NigeriaStudentLoanRepaymentEstimator
      }
      case 'bmi-body-fat-calculator': {
        const { default: BmiBodyFatCalculator } = await import('@/components/tools/BmiBodyFatCalculator')
        return BmiBodyFatCalculator
      }
      case 'daily-calorie-nigerian-food-calculator': {
        const { default: DailyCalorieNigerianFoodCalculator } = await import('@/components/tools/DailyCalorieNigerianFoodCalculator')
        return DailyCalorieNigerianFoodCalculator
      }
      case 'pregnancy-due-date-tracker': {
        const { default: PregnancyDueDateTracker } = await import('@/components/tools/PregnancyDueDateTracker')
        return PregnancyDueDateTracker
      }
      case 'hospital-bill-cost-estimator': {
        const { HospitalBillCostEstimator } = await import('@/components/tools/HospitalBillCostEstimator')
        return HospitalBillCostEstimator
      }
      case 'zakat-calculator': {
        const { default: ZakatCalculator } = await import('@/components/ZakatCalculator')
        return ZakatCalculator
      }
      case 'daily-devotional': {
        const { default: DailyDevotional } = await import('@/components/DailyDevotional')
        return DailyDevotional
      }
      case 'ramadan-hijri-prayer-timetable': {
        const { default: RamadanHijriPrayerTimetable } = await import('@/components/tools/RamadanHijriPrayerTimetable')
        return RamadanHijriPrayerTimetable
      }
      case 'farm-loan-repayment-calculator': {
        const { default: NigeriaFarmLoanRepaymentCalculator } = await import('@/components/tools/NigeriaFarmLoanRepaymentCalculator')
        return NigeriaFarmLoanRepaymentCalculator
      }
      case 'nigeria-ajo-esusu-tracker': {
        const { default: NigeriaAjoEsusuTracker } = await import('@/components/tools/NigeriaAjoEsusuTracker')
        return NigeriaAjoEsusuTracker
      }
      case 'grocery-meal-cost-estimator': {
        const { default: GroceryMealCostEstimator } = await import('@/components/tools/GroceryMealCostEstimator')
        return GroceryMealCostEstimator
      }
      case 'nigeria-trip-fuel-cost-calculator': {
        const { default: NigeriaTripFuelCalculator } = await import('@/components/tools/NigeriaTripFuelCalculator')
        return NigeriaTripFuelCalculator
      }
      case 'generator-fuel-vs-solar-payback-calculator': {
        const { default: GeneratorSolarPaybackCalculator } = await import('@/components/tools/GeneratorSolarPaybackCalculator')
        return GeneratorSolarPaybackCalculator
      }
      case 'recipe-meal-cost-calculator': {
        const { default: RecipeMealCostCalculator } = await import('@/components/tools/RecipeMealCostCalculator')
        return RecipeMealCostCalculator
      }
      case 'electricity-bill-units-calculator': {
        const { default: ElectricityBillUnitsCalculator } = await import('@/components/tools/ElectricityBillUnitsCalculator')
        return ElectricityBillUnitsCalculator
      }
      default:
        console.warn(`Tool slug not found: ${toolSlug}`);
        return null;
    } 
  } catch (error) {
    console.error(`Failed to dynamic load component for slug: ${toolSlug}`, error);
    return null;
  }
} 

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ToolPage({ params }: { params: Promise<Params> }) {
  const { locale, category, tool: toolSlug } = await params
  setRequestLocale(locale)

  // ── Guards ──
  const tool = getToolBySlug(toolSlug)
  if (!tool || tool.category !== category) notFound()

  const categoryData = CATEGORIES.find(c => c.slug === category)
  if (!categoryData) notFound()

  // null = genuinely no content row; real DB errors throw and are NOT cached (a 404
  // here would otherwise be baked into the ISR cache for a day).
  const toolContent = await getToolTranslation(toolSlug, locale)
  if (!toolContent) notFound()

  // ── i18n ──
  const tNav    = await getTranslations({ locale, namespace: 'nav' })
  const tCat    = await getTranslations({ locale, namespace: `categories.${category}` })
  const tCommon = await getTranslations({ locale, namespace: 'common' })

  // ── Data ──
  const BASE_URL     = 'https://www.toolbase.com.ng'
  const toolUrl      = localizedUrl(locale, `/tools/${category}/${toolSlug}`)
  const ToolComponent = await loadToolComponent(toolSlug)
  const isRtl         = locale === 'ar'

  const faqs = (toolContent.faq ?? []).map((item: { q: string; a: string }) => ({
    question: item.q,
    answer:   item.a,
  }))

  // ── Breadcrumb ──
  const breadcrumbItems = [
    { label: tNav('home'),      href: localePath(locale) },
    { label: tNav('tools'),     href: localePath(locale, `/tools`) },
    { label: tCat('name'),      href: localePath(locale, `/tools/${category}`) },
    { label: toolContent.title, href: localePath(locale, `/tools/${category}/${toolSlug}`) },
  ]

  // ── Cited sources (E-E-A-T) ──
  const sourceList: { label: string; url: string }[] = [
    ...(toolContent.sources ?? []),
    ...(toolContent.source_url && !(toolContent.sources ?? []).some((x: { url: string }) => x.url === toolContent.source_url)
      ? [{ label: 'Primary source', url: toolContent.source_url }]
      : []),
  ]
  const citationList = sourceList.map((x) => ({ name: x.label, url: x.url }))
  const toolMeta = getToolBySlug(toolSlug)

  // ── Structured data ──
  const schemas = [
    generateToolSchema({
      title:       toolContent.title,
      description: toolContent.description ?? '',
      url:         toolUrl,
      category,
      locale,
      lastReviewed: toolContent.last_updated ?? null,
      keywords:    toolContent.keywords,
      citations:   citationList,
    }),
    ...(toolContent.article_body && toolContent.article_title && toolContent.last_updated
      ? [generateArticleSchema({
          title:         toolContent.article_title,
          description:   toolContent.meta_description ?? toolContent.description ?? '',
          url:           toolUrl,
          datePublished: toolMeta?.launchDate ?? toolContent.last_updated,
          dateModified:  toolContent.last_updated,
          imageUrl:      `${BASE_URL}/og/tool-default.png`,
          wordCount:     toolContent.article_body.split(/\s+/).filter(Boolean).length,
          keywords:      toolContent.keywords,
          citations:     citationList,
        })]
      : []),
    ...(faqs.length > 0 ? [generateFAQSchema(faqs)] : []),
    generateBreadcrumbSchema(
      breadcrumbItems.map(b => ({ name: b.label, url: `${BASE_URL}${b.href}` }))
    ),
  ]

  const badgeColor = getCategoryBadgeClass(category)

  // ── Article body: markdown (current standard) or legacy raw HTML ──
  // New/rewritten rows store markdown (tables, headings, bold, etc — same
  // as the blog) and render through BlogMarkdownRenderer. A handful of
  // older rows may still hold a raw HTML string from before this change;
  // those keep rendering via dangerouslySetInnerHTML so nothing breaks
  // until they're migrated. Plain text with \n\n breaks (the old default)
  // renders fine as markdown too — no separate branch needed for it.
  const articleBody: string | null = toolContent.article_body ?? null
  const articleIsHtml = articleBody ? /<[a-z][\s\S]*>/i.test(articleBody) : false
  // Supplementary markdown (worked example, rates table, freshness/trust
  // context) — always rendered above the original article_body, in its
  // own column, never merged into or replacing the original copy.
  const contentAddition: string | null = toolContent.content_addition ?? null
  const imageUrl: string | null = toolContent.image_url ?? null
  const imageAlt: string | null = toolContent.image_alt ?? toolContent.title
  const lastUpdated: string | null = toolContent.last_updated ?? null
  const sourceUrl: string | null = toolContent.source_url ?? null
  const lastUpdatedLabel = lastUpdated
    ? new Date(lastUpdated).toLocaleDateString('en-NG', { year: 'numeric', month: 'long' })
    : null

  return (
    <>
      <SchemaOrg schema={schemas} />
      <Header locale={locale} activePath={localePath(locale, `/tools`)} />

      <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb items={breadcrumbItems} />
        <div className="mb-4">
          <BackButton fallbackHref={localePath(locale, `/tools/${category}`)} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 mt-2">

          {/* ── Main column ── */}
          <main className="min-w-0" dir={isRtl ? 'rtl' : 'ltr'}>

            {/* Tool header */}
            <div className="mb-6">
              <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${badgeColor}`}>
                {getToolIcon(tool)} {tCat('name')}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-2">
                {toolContent.title}
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed">
                {toolContent.description}
              </p>
            </div>

            {/* Ad — above tool. TEMPORARILY DISABLED ahead of AdSense
                reapplication: this placement ran before the actual
                calculator, which is worth avoiding while under review.
                Flip the `false` below to re-enable. */}
            {false && (
              <div className="mb-6">
                <p className="text-xs text-gray-500 text-center mb-1">Advertisement</p>
                <AdUnit slot={AD_SLOTS.TOOL_BANNER_1} />
              </div>
            )}

            {/* Interactive tool */}
            <ToolWrapper>
              {ToolComponent ? (
                <ToolComponent locale={locale} />
              ) : (
                <div className="text-center py-16 text-gray-500">
                  <div className="text-4xl mb-3">🔧</div>
                  <p className="font-medium">{tCommon('comingSoon')}</p>
                </div>
              )}
            </ToolWrapper>

            {/* Disclaimer + reviewer on every tool page */}
            <div className="mt-4 space-y-3">
              <ContentDisclaimer locale={locale} kind={disclaimerKindForCategory(category)} />
              <ReviewedBy locale={locale} lastReviewed={lastUpdated} />
            </div>

            {/* Ad — below tool. TEMPORARILY DISABLED, see note above. */}
            {false && (
              <div className="my-6">
                <p className="text-xs text-gray-500 text-center mb-1">Advertisement</p>
                <AdUnit slot={AD_SLOTS.TOOL_BANNER_2} />
              </div>
            )}

            {/* ── Article / SEO content section ── */}
            {toolContent.article_title && (articleBody || contentAddition) && (
              <section
                className="mt-10 border border-gray-200 rounded-2xl p-6 sm:p-8 bg-white"
                aria-labelledby="article-heading"
              >
                <h2
                  id="article-heading"
                  className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-snug"
                >
                  {toolContent.article_title}
                </h2>

                {(lastUpdatedLabel || sourceUrl) && (
                  <p className="text-sm text-gray-500 mb-5 pb-4 border-b border-gray-100">
                    {lastUpdatedLabel && <span>Last updated: {lastUpdatedLabel}</span>}
                    {sourceUrl && (
                      <>
                        {lastUpdatedLabel && <span className="mx-2">·</span>}
                        <a href={sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-700 hover:underline">
                          Source
                        </a>
                      </>
                    )}
                  </p>
                )}

                {imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl}
                    alt={imageAlt ?? ''}
                    loading="lazy"
                    className="rounded-xl w-full h-auto mb-6"
                  />
                )}

                <KeyTakeaways items={toolContent.key_takeaways ?? []} />

                {/* Supplementary addition — always on top, own column,
                    never touches the original article_body below it. */}
                {contentAddition && (
                  <div className="mb-8">
                    <BlogMarkdownRenderer content={contentAddition} locale={locale} />
                  </div>
                )}

                {/* Original article body — untouched */}
                {articleBody && (
                  articleIsHtml ? (
                    // Legacy rich-text / HTML rows from before the markdown switch
                    <div
                      className="prose prose-base sm:prose-lg prose-gray max-w-none
                        prose-headings:font-bold prose-headings:text-gray-800
                        prose-p:text-gray-600 prose-p:leading-relaxed
                        prose-a:text-indigo-700 prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-gray-800 prose-li:text-gray-600"
                      dangerouslySetInnerHTML={{ __html: articleBody }}
                    />
                  ) : (
                    // Markdown (current standard) — same renderer as the blog,
                    // so tables, bold, lists, and headings all work here too.
                    <BlogMarkdownRenderer content={articleBody} locale={locale} />
                  )
                )}

                {(toolContent.methodology || (toolContent.sources ?? []).length > 0) && (
                  <SourcesAndMethod
                    locale={locale}
                    methodology={toolContent.methodology ?? null}
                    sources={sourceList}
                    lastVerified={lastUpdated}
                  />
                )}
              </section>
            )}

            {/* ── FAQ section ── */}
            {faqs.length > 0 && (
              <section className="mt-8" aria-labelledby="faq-heading">
                <h2
                  id="faq-heading"
                  className="text-2xl font-bold text-gray-900 mb-6"
                >
                  {tCommon('frequentlyAsked')}
                </h2>
                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <details
                      key={i}
                      className="group border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <summary
                        id={`faq-${i}`}
                        className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-semibold text-gray-800 hover:bg-gray-50 transition-colors list-none"
                      >
                        <span>{faq.question}</span>
                        <span className="text-gray-500 text-xl flex-shrink-0 group-open:rotate-45 transition-transform duration-200">
                          +
                        </span>
                      </summary>
                      <div className="px-5 pb-5 pt-2 text-gray-600 leading-relaxed text-base border-t border-gray-100">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* ── Sidebar ── */}
          <aside className="space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>

            {/* Sidebar ad. TEMPORARILY DISABLED, see note above. */}
            {false && (
              <div>
                <p className="text-xs text-gray-500 text-center mb-1">Advertisement</p>
                <AdUnit slot={AD_SLOTS.BANNER} format="autorelaxed" />
              </div>
            )}
          </aside>

        </div>

        {/* ── Related content (tools / templates / blog posts) ── */}
        <RelatedContent
          locale={locale}
          categorySlug={category}
          pageType="tool"
          countries={tool.countries}
          excludeToolSlug={toolSlug}
        />
      </div>
      </div>

      <Footer locale={locale} />
    </>
  )
}
