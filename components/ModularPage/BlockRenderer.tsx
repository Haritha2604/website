import type { DynamicPageBlock } from 'lib/types'

import BenefitsBlock from './blocks/BenefitsBlock'
import CircularProgressBlock from './blocks/CircularProgressBlock'
import CircularTabsBlock from './blocks/CircularTabsBlock'
import CtaBannerBlock from './blocks/CtaBannerBlock'
import CustomerVoiceCarouselBlock from './blocks/CustomerVoiceCarouselBlock'
import DifferentiatorsBlock from './blocks/DifferentiatorsBlock'
import DifferentiatorsMediaBlock from './blocks/DifferentiatorsMediaBlock'
import DownloadCtaBlock from './blocks/DownloadCtaBlock'
import DualBenefitsBlock from './blocks/DualBenefitsBlock'
import FloatingAvatarsBlock from './blocks/FloatingAvatarsBlock'
import HeroBlock from './blocks/HeroBlock'
import HeroPanelBlock from './blocks/HeroPanelBlock'
import ImpactMetricsBlock from './blocks/ImpactMetricsBlock'
import IndustryBadgesBlock from './blocks/IndustryBadgesBlock'
import InfoBannerBlock from './blocks/InfoBannerBlock'
import IntegrationNewBlock from './blocks/IntegrationNewBlock'
import JumboCtaPanelBlock from './blocks/JumboCtaPanelBlock'
import KeyNumberPanelBlock from './blocks/KeyNumberPanelBlock'
import LogoGridBlock from './blocks/LogoGridBlock'
import LogoPairBlock from './blocks/LogoPairBlock'
import MediaFeatureBlock from './blocks/MediaFeatureBlock'
import MediaSplitBlock from './blocks/MediaSplitBlock'
import MediaTextBlock from './blocks/MediaTextBlock'
import ModelCardsBlock from './blocks/ModelCardsBlock'
import NewHeroBlock from './blocks/NewHeroBlock'
import OrbitSnapBlock from './blocks/OrbitSnapBlock'
import ProblemStatementBlock from './blocks/ProblemStatementBlock'
import ResourceCardsBlock from './blocks/ResourceCardsBlock'
import RichTextBlock from './blocks/RichTextBlock'
import SimpleCtaPanelBlock from './blocks/SimpleCtaPanelBlock'
import SimpleTitleCardBlock from './blocks/SimpleTitleCardBlock'
import TabbedPanelBlock from './blocks/TabbedPanelBlock'
import TestimonialSliderBlock from './blocks/TestimonialSliderBlock'
import VideoPanelBlock from './blocks/VideoPanelBlock'
import WhoWeServeScrollBlock from './blocks/WhoWeServeScrollBlock'
import ZalarisModelBlock from './blocks/ZalarisModelBlock'

interface Props {
    blocks?: DynamicPageBlock[]
}

const BlockRenderer = ({ blocks }: Props) => {
    if (!blocks?.length) return null

    return (
        <>
            {blocks.map((block) => {
                switch (block._type) {
                    case 'heroBlock':
                        return (
                            <HeroBlock key={block._key} block={block as any} />
                        )
                    case 'heroPanelBlock':
                        return (
                            <HeroPanelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'tabbedPanelBlock':
                        return (
                            <TabbedPanelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'circularTabs':
                        return (
                            <CircularTabsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'newHeroBlock':
                        return (
                            <NewHeroBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'richTextBlock':
                        return (
                            <RichTextBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'mediaTextBlock':
                        return (
                            <MediaTextBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'mediaFeatureBlock':
                        return (
                            <MediaFeatureBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'mediaSplitBlock':
                        return (
                            <MediaSplitBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'videoPanelBlock':
                        return (
                            <VideoPanelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'modelCardsBlock':
                        return (
                            <ModelCardsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'zalarisModelBlock':
                        return (
                            <ZalarisModelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'differentiatorsBlock':
                        return (
                            <DifferentiatorsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'differentiatorsMediaBlock':
                        return (
                            <DifferentiatorsMediaBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'customerVoiceCarouselBlock':
                        return (
                            <CustomerVoiceCarouselBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'whoWeServeScrollBlock':
                        return (
                            <WhoWeServeScrollBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'integrationNewBlock':
                        return (
                            <IntegrationNewBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'industryBadgesBlock':
                        return (
                            <IndustryBadgesBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'circularProgressBlock':
                        return (
                            <CircularProgressBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'impactMetricsBlock':
                        return (
                            <ImpactMetricsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'keyNumberPanelBlock':
                        return (
                            <KeyNumberPanelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'orbitSnapBlock':
                        return (
                            <OrbitSnapBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'ctaBannerBlock':
                        return (
                            <CtaBannerBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'logoGridBlock':
                        return (
                            <LogoGridBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'infoBannerBlock':
                        return (
                            <InfoBannerBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'benefitsBlock':
                        return (
                            <BenefitsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'simpleTitleCardBlock':
                        return (
                            <SimpleTitleCardBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'resourceCardsBlock':
                        return (
                            <ResourceCardsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'simpleCtaPanel':
                        return (
                            <SimpleCtaPanelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'dualBenefitsBlock':
                        return (
                            <DualBenefitsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'logoPairBlock':
                        return (
                            <LogoPairBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'floatingAvatarsBlock':
                        return (
                            <FloatingAvatarsBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'testimonialSliderBlock':
                        return (
                            <TestimonialSliderBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'jumboCtaPanel':
                        return (
                            <JumboCtaPanelBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'downloadCtaBlock':
                        return (
                            <DownloadCtaBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    case 'problemStatementBlock':
                        return (
                            <ProblemStatementBlock
                                key={block._key}
                                block={block as any}
                            />
                        )
                    default:
                        return null
                }
            })}
        </>
    )
}

export default BlockRenderer
