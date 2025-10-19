function News() {
    return(
        <div className="w-1/4 bg-blue-500 text-white p-6">
          <h2 className="text-2xl font-bold pl-30 mb-4">News</h2>
          <p className="mb-4 font-medium">
            Today's Highlights in Tech (September 8, 2025)
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              1. XPENG Unveils AI-Powered Mobility Innovations at IAA Mobility
              2025
            </li>
            <li>2. Google Makes AI Mode More Accessible</li>
            <li>3. Major Tech Firms Announce Widespread Layoffs</li>
            <li>4. Mercedes-Benz Introduces GLC with EQ Technology</li>
            <li>
              5. Hisense's 116-inch RGB-MiniLED TV Aims for Cinema-Level
              Immersion
            </li>
          </ul>
        </div>
    )
}

export default News