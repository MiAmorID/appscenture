import { AppProps } from 'next/app'
import '../styles/globals.css'
import DiscordWidget from '../components/DiscordWidget'

const MyApp = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Component {...pageProps} />
      <DiscordWidget />
    </>
  )
}

export default MyApp