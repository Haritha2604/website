import { usePathname } from 'next/navigation'

function useCategoryType() {
  const pathname = usePathname()

  return {
    isSapProducts: pathname?.includes('sap_products_&_services'),
    isHrPayrollServices: pathname?.includes('hr_&_payroll_services'),
    isHrPayrollSolutions: pathname?.includes('hr_&_payroll_solutions'),
    isOther:
      !pathname?.includes('sap_products_&_services') ||
      !pathname?.includes('hr_&_payroll_services') ||
      !pathname?.includes('hr_&_payroll_solutions'),
  }
}

export default useCategoryType
