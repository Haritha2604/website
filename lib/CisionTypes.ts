export interface CisionAnnouncements {
  readonly PageIndex: number
  readonly PageSize: number
  readonly TotalFoundReleases: number
  readonly TotalFoundMedias: number
  readonly ReleaseFeedIdentifier: string
  readonly MediaFeedIdentifier: string
  readonly Releases: Release[]
  readonly Medias: any[]
  readonly Title: string
  readonly Author: string
  readonly DatePackaged: Date
}

export interface Release {
  readonly Id: number
  readonly EncryptedId: string
  readonly IsRegulatory: boolean
  readonly SuppressImageOnCisionWire: boolean
  readonly PublishDate: Date
  readonly LastChangeDate: Date
  readonly Title: string
  readonly Intro: string
  readonly IptcCode: string
  readonly InformationType: InformationType
  readonly LanguageCode: LanguageCode
  readonly CountryCode: CountryCode
  readonly CanonicalURL: string
  readonly CisionWireURL: string
  readonly RawHTMLURL: string
  readonly LanguageVersions: any[]
  readonly Images: Image[]
  readonly Tickers: Ticker[]
}

export enum CountryCode {
  SE = 'SE',
}

export interface Image {
  readonly MediaType: string
  readonly FileName: string
  readonly DownloadURL: string
  readonly Photographer: string
  readonly UrlTo100X100Thumbnail: string
  readonly UrlTo200X200Thumbnail: string
  readonly UrlTo100X100ArResized: string
  readonly UrlTo200X200ArResized: string
  readonly UrlTo400X400ArResized: string
  readonly UrlTo800X800ArResized: string
  readonly UrlTo800x800ArResized: string
  readonly CreateDate: Date
  readonly Title: string
  readonly Description: string
  readonly Keywords: any[]
}

export enum InformationType {
  KMK = 'KMK',
  RDV = 'RDV',
  RPT = 'RPT',
}

export enum LanguageCode {
  EN = 'EN',
}

export interface Ticker {
  readonly Symbol: Symbol
  readonly Isin: Isin
  readonly PrimaryListing: boolean
  readonly IsShare: boolean
  readonly MarketPlaceSymbol: MarketPlaceSymbol
  readonly MarketPlaceName: MarketPlaceName
  readonly MarketPlaceBloombergCode: MarketPlaceCode
  readonly MarketPlaceMarketWireCode: MarketPlaceMarketWireCode
  readonly MarketPlaceIsRegulated: boolean
  readonly MarketPlaceCountryCode: MarketPlaceCode
}

export enum Isin {
  NO0010708910 = 'NO0010708910',
}

export enum MarketPlaceCode {
  NO = 'NO',
}

export enum MarketPlaceMarketWireCode {
  OSLO = 'OSLO',
}

export enum MarketPlaceName {
  EuronextOslo = 'Euronext Oslo',
}

export enum MarketPlaceSymbol {
  OSE = 'OSE',
}

export enum Symbol {
  ZAL = 'ZAL',
}

export interface Media {
  readonly MediaType: string
  readonly FileName: string
  readonly DownloadURL: string
  readonly Photographer: string
  readonly UrlTo100X100Thumbnail: string
  readonly UrlTo200X200Thumbnail: string
  readonly UrlTo100X100ArResized: string
  readonly UrlTo200X200ArResized: string
  readonly UrlTo400X400ArResized: string
  readonly UrlTo800X800ArResized: string
  readonly CreateDate: string
  readonly Title: string
  readonly Description: string
  readonly Keywords: string[]
}

export interface CisionAnnouncement {
  Release: CisionAnnouncementBody
  Title: string
  Author: string
  DatePackaged: string
}
export interface CisionAnnouncementBody {
  HtmlCompanyInformation: string
  HtmlContact: string
  HtmlTitle: string
  HtmlHeader: string
  HtmlIntro: string
  Body: string
  HtmlBody: string
  Complete: string
  ServiceCategories: any[]
  MainJobId: number
  SourceId: number
  SourceIsListed: boolean
  SourceName: string
  SeOrganizationNumber: string
  LogoUrl: string
  CompanyInformation: string
  Contact: string
  Header: string
  Keywords: string[]
  QuickFacts: any[]
  Categories: Category[]
  Videos: any[]
  Files: File[]
  Quotes: any[]
  ExternalLinks: any[]
  EmbeddedItems: any[]
  Id: number
  EncryptedId: string
  IsRegulatory: boolean
  SuppressImageOnCisionWire: boolean
  PublishDate: string
  LastChangeDate: string
  Title: string
  Intro: string
  IptcCode: string
  InformationType: string
  LanguageCode: string
  CountryCode: string
  CanonicalUrl: string
  CisionWireUrl: string
  RawHtmlUrl: string
  LanguageVersions: LanguageVersion[]
  Images: Image[]
  Tickers: any[]
}

interface LanguageVersion {
  Code: string
  ReleaseId: number
}
export interface File {
  MediaType: string
  IsMain: boolean
  FileName: string
  Url: string
  CreateDate: string
  Title: string
  Description: string
  Keywords: any[]
}
interface Category {
  Code: string
  Name: string
}

//
export interface News {
  PageIndex: number
  PageSize: number
  TotalFoundReleases: number
  TotalFoundMedias: number
  ReleaseFeedIdentifier: string
  MediaFeedIdentifier: string
  Releases: Release[]
  Medias: any[]
  Title: string
  Author: string
  DatePackaged: string
}
