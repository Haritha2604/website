import axios from 'axios'
import { format, parseISO } from 'date-fns'
import Highchairs from 'highcharts/highstock'
import HighchartsReact from 'highcharts-react-official'
import { useEffect, useState } from 'react'
import Arrow from '@/components/Arrow'

import Button from './Button'

interface ShareQuote {
  QuoteTime: string
  QuoteType: string
  Price: number
}

interface ShareTrade {
  TradeTime: string
  Reference: string
  Price: number
  Quantity: number
  Code: number
}

interface ShareGraphData {
  Instruments: {
    Quotes: ShareQuote[]
  }[]
}

interface TradeData {
  Instruments: {
    ISIN: string
    TickerName: string
    TickerType: string
    TickerSymbol: string
    MarketPlace: string
    TradeCurrency: string
    Trades: ShareTrade[]
  }[]
  Title: string
  Author: string
  DataProvider: string
  DatePackaged: string
}

const styles = {
  container: 'rounded-lg border border-light_blue p-[40px] laptop:p-[50px]',
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold text-dark_blue text-center mb-[30px] tab:mb-[45px] desktop:mb-[60px]',
  contentContainer: 'flex gap-[25px] laptop:gap-[43px] flex-col-reverse desktop:flex-row',
  leftContainer: 'desktop:w-[39%] mt-[20px] desktop:mt-[11px]',
  headingContainer: 'flex flex-col  gap-[20px]',
  titleUpdate: 'max-mobile:mobile_TitleSmall_Semibold title_small_semibold',
  delay: 'max-mobile:mobile_main_text_big_regular main_text_big_regular',
  tickerContainer: 'mt-[32px]',
  ticker: 'flex max-mobile:gap-[16px] gap-[35px] mb-[65px] items-center min-w-max',
  tickerTitle: 'title_medium_bold flex gap-[10px]  items-center',
  titleSmall: '"text-right main_text_small_regular"',
}

const calculatePercentageChange = (
  currentPrice: number,
  index: number,
  dataPoints: number[][],
): number => {
  const prevPrice = dataPoints[index - 1] ? dataPoints[index - 1][1] : currentPrice
  return prevPrice ? ((currentPrice - prevPrice) / prevPrice) * 100 : 0
}

const Graph = () => {
  const [shareGraphData, setShareGraphData] = useState<ShareGraphData | null>(null)
  const [tradeData, setTradeData] = useState<TradeData | null>(null)
  const [realTimePrice, setRealTimePrice] = useState<number | null>(null)
  const [quoteTime, setQuoteTime] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [previousPrice, setPreviousPrice] = useState<number | null>(null)
  const [lastKnownPrice, setLastKnownPrice] = useState<number | null>(null)
  const [isClient, setIsClient] = useState<boolean>(false)

  const fetchShareGraphData = async (): Promise<void> => {
    try {
      const response = await axios.get<ShareGraphData>(
        'https://publish.ne.cision.com/papi/ShareHistory/5FA2901075554AF38801B748810FB932?format=json',
      )
      const instruments = response.data?.Instruments
      if (instruments && instruments.length > 0) {
        const quotes = instruments[0].Quotes
        if (quotes.length >= 2) {
          const sortedQuotes = quotes.sort(
            (a, b) => new Date(a.QuoteTime).getTime() - new Date(b.QuoteTime).getTime(),
          )
        } else {
          setError('Not enough data for chart display.')
        }
      } else {
        setError('No instruments data found for chart.')
      }
      setShareGraphData(response.data)
    } catch (error) {
      console.error('Error fetching chart data:', error)
      setError('Error fetching chart data')
    }
  }

  // ... existing code ...

  const fetchTrade = async (): Promise<void> => {
    try {
      const response = await axios.get<TradeData>(
        'https://publish.ne.cision.com/papi/Ticker/21BD1E3AB1274FDAB0411D1B6817997A/Trades?format=json',
      )
      const instruments = response.data?.Instruments
      if (instruments && instruments.length > 0) {
        const trades = instruments[0].Trades
        if (trades && trades.length >= 2) {
          const sortedTrades = trades.sort(
            (a: ShareTrade, b: ShareTrade) =>
              new Date(a.TradeTime).getTime() - new Date(b.TradeTime).getTime(),
          )
          const latestTrade = sortedTrades[sortedTrades.length - 1]
          setPreviousPrice(latestTrade.Price)
          // Set the current price
          setRealTimePrice(latestTrade.Price)

          // Update lastKnownPrice for next comparison
          setLastKnownPrice(latestTrade.Price)

          setQuoteTime(parseISO(latestTrade.TradeTime))
        } else {
          setError('Not enough data for price calculation.')
        }
      } else {
        setError('No instruments data found.')
      }
      setTradeData(response.data)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Error fetching data')
    }
  }

  useEffect(() => {
    setIsClient(true)
    fetchShareGraphData()
    fetchTrade()

    const interval = setInterval(() => {
      fetchShareGraphData()
      fetchTrade()
    }, 30000)

    return () => clearInterval(interval)
  }, [realTimePrice, previousPrice, lastKnownPrice])

  const prepareChartOptions = (): Highcharts.Options => {
    if (!shareGraphData?.Instruments?.[0]?.Quotes) {
      return {}
    }

    const quotes = shareGraphData.Instruments[0].Quotes as {
      QuoteTime: string
      Price: number
    }[]

    const now = new Date()
    const threeMonthsAgo = new Date(now.setMonth(now.getMonth() - 3))

    const dataPoints: [number, number][] = quotes
      .map((quote) => [new Date(quote.QuoteTime).getTime(), quote.Price] as [number, number])
      .filter(([date]) => date >= threeMonthsAgo.getTime())

    const prices = dataPoints.map(([, price]) => price)
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)

    const roundedTicks: number[] = []
    const step = 5
    for (let i = Math.floor(minPrice / step) * step; i <= maxPrice + step; i += step) {
      roundedTicks.push(i)
    }

    return {
      chart: {
        height: 200,
      },
      xAxis: {
        type: 'datetime',
        labels: {
          format: '{value:%e %B}',
        },
        min: threeMonthsAgo.getTime(),
        tickPositioner: function (this: Highcharts.Axis): number[] {
          const positions: number[] = []
          let current = this.min as number
          const max = this.max as number
          const dayInterval = 15 * 24 * 3600 * 1000

          while (current <= max) {
            positions.push(current)
            current += dayInterval
          }
          return positions.filter((position) => position !== undefined)
        },
      },
      yAxis: {
        title: { text: '' },
        opposite: true,
        tickPositions: roundedTicks,
      },
      plotOptions: {
        series: {
          lineWidth: 2,
          events: {
            mouseOver: function () {
              this?.graph?.attr('stroke', '#E9580C')
            },
            mouseOut: function () {
              this?.graph?.attr('stroke', '#004F9E')
            },
          },
        },
      },
      series: [
        {
          type: 'line',
          name: 'ZAL',
          data: dataPoints,
          tooltip: {
            valueDecimals: 2,
            valuePrefix: 'NOK ',
            pointFormatter: function (this: Highcharts.Point): string {
              const currentPrice = this.y as number
              const index = this.index as number
              const percentageChange = calculatePercentageChange(currentPrice, index, dataPoints)

              return `<b>${this.series.name}:</b> NOK ${currentPrice} (${percentageChange.toFixed(2)}%)`
            },
          },
          color: '#004F9E',
        },
      ],
      tooltip: { shared: true, xDateFormat: '%B %e, %Y' },
      credits: { enabled: false },
      rangeSelector: { enabled: false },
      navigator: { enabled: false },
      scrollbar: { enabled: false },
    }
  }

  const getArrowChangeColor = () => {
    if (realTimePrice === null) return 'black'
    if (previousPrice === null) return 'black'
    return realTimePrice > previousPrice ? 'green' : realTimePrice < previousPrice ? 'red' : 'black'
  }

  const getPriceChangeColor = () => {
    if (realTimePrice === null) return 'text-main'
    if (previousPrice === null) return 'text-main'
    return realTimePrice > previousPrice
      ? 'text-green-500'
      : realTimePrice < previousPrice
        ? 'text-red-500'
        : 'text-main'
  }

  const arrowClass = () => {
    if (realTimePrice === null || previousPrice === null) {
      return 'rotate-0'
    }

    if (realTimePrice > previousPrice) {
      return '-rotate-45'
    } else if (realTimePrice < previousPrice) {
      return 'rotate-45'
    }

    return 'rotate-0'
  }

  if (!isClient) {
    return <div>Loading...</div>
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Zalaris (ZAL) Oslo Børs</h1>
      <div className={styles.contentContainer}>
        <div className={styles.leftContainer}>
          <div className={styles.headingContainer}>
            <h3 className={styles.titleUpdate}>Updated</h3>
            <div>
              {quoteTime && (
                <time className={styles.titleUpdate} dateTime={quoteTime.toISOString()}>
                  {format(quoteTime, 'd LLLL, yyyy HH:mm')}
                </time>
              )}
              <p className={styles.delay}>min. 15 min delay</p>
            </div>
          </div>
          <div className={styles.tickerContainer}>
            <div className={styles.ticker}>
              <span className={`${getPriceChangeColor()} ${styles.tickerTitle}`}>
                {realTimePrice !== null ? `${realTimePrice.toFixed(2)}` : 'Loading...'}
                <Arrow
                  data-testid="arrow-icon"
                  className={arrowClass()}
                  color={getArrowChangeColor()}
                />
              </span>

              <p>
                {realTimePrice && previousPrice
                  ? `${(realTimePrice - previousPrice).toFixed(2)} NOK`
                  : 'Loading...'}
              </p>
            </div>
            <Button
              variant="investor"
              link={
                'https://live.euronext.com/en/search_instruments/ZAL?restMic=XOSL,XOAS,MERK,XOAM,DOSL,WOMF&idRest=132'
              }
              text="More share info"
              isExternal={true}
            />
          </div>
        </div>
        <div className="desktop:w-[61%]">
          {error ? (
            <div>{error}</div>
          ) : !shareGraphData ? (
            <p>Loading...</p>
          ) : (
            <>
              <HighchartsReact
                highcharts={Highchairs}
                constructorType={'stockChart'}
                options={prepareChartOptions()}
              />
              <p className={styles.titleSmall}>
                Trades are delayed 15 minutes. Source:
                {tradeData?.DataProvider || 'Cision/Millistream'}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Graph
