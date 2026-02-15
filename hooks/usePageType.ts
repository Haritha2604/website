import { usePathname } from 'next/navigation'

function usePageType() {
  const pathname = usePathname()

  return {
    isPeopleHub: pathname?.includes('people-hub'),
    isOutsourcing: pathname?.includes('outsourcing'),
    isConsulting: pathname?.includes('consulting'),
    isSapConsulting: pathname?.includes('sap_consulting'),
    isManagedServices: pathname?.includes('managed-services'),
    isWhoWeServe: pathname?.includes('who-we-serve'),
    isCorporate:
      !pathname?.includes('consulting') &&
      !pathname?.includes('outsourcing') &&
      !pathname?.includes('managed-services') &&
      !pathname?.includes('sap_consulting') &&
      !pathname?.includes('people-hub') &&
      !pathname?.includes('who-we-serve'),
  }
}

export default usePageType
