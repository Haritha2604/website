import React from 'react'

import { render, screen } from '@testing-library/react'

import LandingPageHero from '../../components/LandingPageHero'
import '@testing-library/jest-dom'

const imageUrl = 'https://picsum.photos'
const encodedImageUrl = encodeURIComponent(imageUrl)
const videoUrl = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

describe('LandingPageHero Responsive Tests', () => {
  test('renders correct video and image URLs', () => {
    render(
      <LandingPageHero
        title="Title"
        heading="Heading"
        subheading="Subheading"
        backgroundVideoUrl={videoUrl}
        overlayImageUrl={imageUrl}
        isMobileView={false}
      />,
    )

    // Check the video URL via the source element inside the video tag
    const videoElement = screen.getByTestId('backgroundVideo').querySelector('source')
    expect(videoElement).toHaveAttribute('src', videoUrl)

    // Check the overlay image URL
    const imageElement = screen.getByTestId('overlayImage')
    expect(imageElement).toHaveAttribute(
      'src',
      expect.stringContaining(`/_next/image?url=${encodedImageUrl}`),
    )
  })
})
