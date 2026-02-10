import { HydrationOverlay } from "@builder.io/react-hydration-overlay";
import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Head from "next/head"; // Import the Head component from next/head

import '../globals.css'

export const metadata = {
    title: 'TweetStreet',
    description: 'TweetStreet next14 v1.00 application'
}


function Header() {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: 20 }}>
      <h1>TweetStreet</h1>
      <SignedIn>
        {}
        <UserButton />
      </SignedIn>
      <SignedOut>
        {}
        <SignInButton />
      </SignedOut>
    </header>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <Head>
        {}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <body className={'bg-dark-1'}>
        <ClerkProvider>
          <Header />
          <div className="w-full flex justify-center items-center min-h-screen">{children}</div>
        </ClerkProvider>
      </body>
    </html>
  );
}

