import Layout from 'components/Layout'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { getClient, getMenus } from 'lib/sanity.client'
import type { Navigation_V2 } from 'lib/types'
import type { GetStaticProps } from 'next'
import Head from 'next/head'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

import type { SharedPageProps } from './_app'

interface StyleguidePageProps extends SharedPageProps {
    navigation: Navigation_V2
}

const typeRows = [
    { label: 'H1', size: '72px / 82px', className: 'mp-h1-semi' },
    { label: 'H2', size: '64px / 74px', className: 'mp-h2' },
    { label: 'H3', size: '56px / 66px', className: 'mp-h3-semi' },
    { label: 'H4', size: '48px / 58px', className: 'mp-h4' },
    { label: 'H5', size: '40px / 50px', className: 'mp-h5' },
    { label: 'H6', size: '32px / 42px', className: 'mp-h6' },
    { label: 'H7', size: '24px / 34px', className: 'mp-h7' },
    { label: 'P1', size: '20px / 30px', className: 'mp-p1' },
    { label: 'P1 - Semi bold', size: '20px / 30px', className: 'mp-p1-semi' },
    { label: 'P2', size: '18px / 28px', className: 'mp-p2' },
    { label: 'P2 - Semi bold', size: '18px / 28px', className: 'mp-p2-semi' },
    { label: 'P3', size: '16px / 26px', className: 'mp-p3' },
    { label: 'P3 - Semi bold', size: '16px / 26px', className: 'mp-p3-semi' },
] as const

const typeSamples: Record<string, string> = {
    H1: 'Proxima Nova',
    H2: 'Proxima Nova',
    H3: 'Proxima Nova',
    H4: 'Proxima Nova',
    H5: 'Proxima Nova',
    H6: 'Proxima Nova',
    H7: 'Proxima Nova',
    P1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'P1 - Semi bold':
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    P2: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'P2 - Semi bold':
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    P3: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'P3 - Semi bold':
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
}

const colorSwatches = [
    { hex: '#0063DB' },
    { hex: '#17245F' },
    { hex: '#E9580C' },
    { hex: '#004F9E' },
    { hex: '#18B2E8' },
]

export default function StyleguidePage({ navigation }: StyleguidePageProps) {
    return (
        <Layout preview={false} loading={false} navigation={navigation}>
            <Head>
                <title>Zalaris Styleguide</title>
            </Head>
            <div className="flex flex-col gap-16 pb-20">
                <section className="mp-container">
                    <h1 className="mp-h2 text-main_text">Styleguide</h1>
                </section>

                <section className="mp-container">
                    <h2 className="mp-h5 text-main_text">Grid system</h2>
                    <div className="mt-8 overflow-x-auto">
                        <div className="min-w-[1296px]">
                            <div className="mp-row">
                                {Array.from({ length: 12 }).map((_, index) => (
                                    <div
                                        key={`col-${index}`}
                                        className="mp-col h-[160px] rounded bg-[#D8DEE9]"
                                    />
                                ))}
                            </div>
                            <div className="mt-4 flex flex-wrap gap-6 text-sap_grey">
                                <span className="mp-p3-semi">Column 86px</span>
                                <span className="mp-p3-semi">Gutter 24px</span>
                            </div>
                            <div className="mt-4 text-center mp-p3-semi text-sap_grey">
                                1296px
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mp-container">
                    <h2 className="mp-h5 text-main_text">Typography</h2>
                    <div className="mt-8 flex flex-col gap-6">
                        {typeRows.map((row) => (
                            <div
                                key={row.label}
                                className="grid grid-cols-[160px_1fr] gap-6 items-start"
                            >
                                <div className="text-sap_grey">
                                    <div className="mp-p3-semi text-main_text">
                                        {row.label}
                                    </div>
                                    <div className="mp-p3">{row.size}</div>
                                </div>
                                <div className={row.className}>
                                    {typeSamples[row.label]}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mp-container">
                    <h2 className="mp-h5 text-main_text">Buttons</h2>
                    <div className="mt-8 flex flex-col gap-4">
                        <div className="grid grid-cols-[160px_1fr] items-center gap-6">
                            <span className="mp-p2">Primary CTA</span>
                            <StyleguideButton
                                text="Talk to an expert"
                                variant="primary"
                            />
                        </div>
                        <div className="grid grid-cols-[160px_1fr] items-center gap-6">
                            <span className="mp-p2">Secondary CTA</span>
                            <StyleguideButton
                                text="Explore more"
                                variant="secondary"
                            />
                        </div>
                        <div className="grid grid-cols-[160px_1fr] items-center gap-6">
                            <span className="mp-p2">Tertiary CTA</span>
                            <StyleguideButton
                                text="Contact us"
                                variant="tertiary"
                            />
                        </div>
                        <div className="grid grid-cols-[160px_1fr] items-center gap-6">
                            <span className="mp-p2">Text hyperlink</span>
                            <StyleguideButton
                                text="Read full story"
                                variant="link"
                            />
                        </div>
                        <div className="grid grid-cols-[160px_1fr] items-center gap-6">
                            <span className="mp-p2">Icon CTA</span>
                            <StyleguideButton
                                ariaLabel="Icon CTA"
                                variant="icon"
                            />
                        </div>
                    </div>
                </section>

                <section className="mp-container">
                    <h2 className="mp-h5 text-main_text">Colors</h2>
                    <div className="mt-8 grid grid-cols-2 gap-6 tab:grid-cols-5">
                        {colorSwatches.map((color) => (
                            <div
                                key={color.hex}
                                className="flex flex-col items-center gap-3"
                            >
                                <div
                                    className="h-24 w-24 rounded-lg"
                                    style={{ backgroundColor: color.hex }}
                                />
                                <span className="mp-p3-semi text-sap_grey">
                                    {color.hex.replace('#', '')}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export const getStaticProps: GetStaticProps<StyleguidePageProps> = async (
    ctx,
) => {
    const client = getClient()
    const locale = getLocaleFromContext(ctx)
    const navigation = await getMenus(client, locale)

    if (!navigation) {
        return { notFound: true }
    }

    return {
        props: {
            navigation,
            draftMode: false,
            token: '',
        },
        revalidate: DEFAULT_REVALIDATE,
    }
}
