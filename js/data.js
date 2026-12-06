/* New England: Newport to Boston — Trip Itinerary Data
 *
 * window.TRIP schema (matches js/app.js):
 *   footnote:   string (last-checked notice)
 *   categories: { [key]: { label, short, color, ink, on } }
 *   bases:      [{ name, meta, anchor, dayTrip? }]
 *   days:       [{ n, where, title, intro?, from?: [lat, lng], items: [...] }]
 *     item is one of:
 *       place:   { id, name, cat, town, lat, lng, label?, addr?, desc?, note?, tip?,
 *                  links?: { web?, webLabel?, tickets?, ticketsLabel?, wiki?, wikiLabel? },
 *                  nights?, alt?, q?, by? }
 *       leg:     { leg: "car" | "train" | "plane", text, via?: [[lat, lng, "label"], ...] }
 *       heading: { heading: "Sub-heading text" }
 *   tips:       [{ title, text, link?: { label, href }, links?: [{ label, href }], signs?, more? }]
 */

window.TRIP = {
  footnote: "Place details were last checked in December 2026. Hours, prices and seasonal schedules change, so confirm before you go.",

  categories: {
    stay:   { label: "Stay",            short: "Stay",   color: "#5856D6", ink: "#4340B8", on: "#FFFFFF" },
    sight:  { label: "Sights & Walks",  short: "Sights", color: "#FF2D55", ink: "#C4183C", on: "#FFFFFF" },
    food:   { label: "Food & Coffee",   short: "Food",   color: "#FF9500", ink: "#A85E00", on: "#FFFFFF" },
    drinks: { label: "Drinks & Bars",   short: "Drinks", color: "#AF52DE", ink: "#8231AD", on: "#FFFFFF" },
    shop:   { label: "Markets & Shops", short: "Shops",  color: "#FFCC00", ink: "#856700", on: "#221E1A" }
  },

  bases: [
    { name: "Newport", meta: "2 nights", anchor: "p-n-residence-inn" },
    { name: "Boston",  meta: "3 nights", anchor: "p-b-moxy" },
    { name: "Salem",   meta: "day trip", anchor: "p-s-salem", dayTrip: true }
  ],

  days: [
    {
      n: 1,
      where: "Newport",
      title: "Drive to Newport, The Breakers, and pizza",
      intro: "We drove up to Aquidneck Island, checked into our hotel in Middletown, toured Newport's grandest Gilded Age mansion, and wrapped up with sourdough pizza downtown.",
      items: [
        {
          leg: "car",
          text: "Drive to Newport (about 3 hrs)."
        },
        {
          id: "n-residence-inn",
          name: "Residence Inn Newport Middletown",
          cat: "stay",
          town: "Middletown, RI",
          lat: 41.5256,
          lng: -71.2923,
          nights: 2,
          addr: "325 West Main Road, Middletown, RI 02842",
          desc: "Extended-stay suite hotel just north of downtown Newport with in-room kitchens, complimentary breakfast, and free on-site parking.",
          tip: "Staying in Middletown saves on downtown hotel rates and parking, and it is about a ten-minute drive to Thames Street and the mansions.",
          links: {
            web: "https://www.marriott.com/en-us/hotels/pvdnm-residence-inn-newport-middletown/overview/"
          }
        },
        {
          id: "n-breakers",
          name: "The Breakers",
          cat: "sight",
          town: "Newport, RI",
          lat: 41.46972,
          lng: -71.29861,
          label: "Mansion",
          by: "car",
          addr: "44 Ochre Point Ave, Newport, RI 02840",
          desc: "The 70-room Italian Renaissance-style summer estate built in 1895 for Cornelius Vanderbilt II, overlooking the Atlantic cliffs.",
          tip: "Tickets are timed-entry and best booked in advance. Bring your own headphones or earbuds for the downloadable self-guided audio tour.",
          links: {
            web: "https://www.newportmansions.org/mansions-and-gardens/the-breakers/",
            tickets: "https://www.newportmansions.org/tickets/",
            wiki: "https://en.wikipedia.org/wiki/The_Breakers"
          }
        },
        {
          id: "n-mother",
          name: "Mother Pizzeria",
          cat: "food",
          town: "Newport, RI",
          lat: 41.4902,
          lng: -71.3177,
          label: "Dinner",
          by: "car",
          addr: "49 Long Wharf Mall, Newport, RI 02840",
          desc: "Neighborhood pizzeria in Long Wharf Mall serving naturally fermented sourdough pizzas, salads, and cocktails.",
          tip: "Reserve ahead on Resy, though they hold bar seats and a section of tables for walk-ins. First-hour parking is validated at Long Wharf Mall.",
          links: {
            web: "https://www.motherpizzeria.com/location/mother-pizzeria-newport/"
          }
        }
      ]
    },
    {
      n: 2,
      where: "Newport",
      title: "Harbor cruise, Ocean Drive, and Cliff Walk",
      intro: "A full coastal day in Newport: morning coffee, browsing the harborfront, getting out on Narragansett Bay, driving the peninsula, walking the cliffs, and seafood on the water.",
      from: [41.5256, -71.2923],
      items: [
        {
          id: "n-nitro",
          name: "The Nitro Bar",
          cat: "food",
          town: "Newport, RI",
          lat: 41.4832,
          lng: -71.3137,
          label: "Coffee",
          by: "car",
          addr: "404 Thames St, Newport, RI 02840",
          desc: "Rhode Island coffee shop known for nitro cold brew on tap, creative seasonal lattes, and breakfast bites.",
          tip: "They have two Newport shops (Thames Street and 2 Pond Ave). Lines build up mid-morning, so ordering ahead online saves time.",
          links: {
            web: "https://thenitrocart.com/pages/contact"
          }
        },
        {
          id: "n-bowens",
          name: "Bowen's Wharf",
          cat: "shop",
          town: "Newport, RI",
          lat: 41.4867,
          lng: -71.3164,
          label: "Waterfront",
          addr: "13 Bowen's Wharf, Newport, RI 02840",
          desc: "Historic 18th-century brick-and-granite commercial wharf lined with harborfront shops, galleries, restaurants, and boat departures.",
          tip: "A good place to park once and explore the downtown waterfront on foot before your harbor cruise.",
          links: {
            web: "https://bowenswharf.com/about-bowens-wharf/"
          }
        },
        {
          id: "n-cruise",
          name: "Coastal Queen Cruises",
          cat: "sight",
          town: "Newport, RI",
          lat: 41.4865,
          lng: -71.3172,
          label: "Boat cruise",
          addr: "5 Bowen's Landing, Bowen's Wharf, Newport, RI 02840",
          desc: "Narrated sightseeing cruises through Newport Harbor and Narragansett Bay past lighthouses, historic forts, and waterfront estates.",
          tip: "Advance reservations are required, and regular scenic bay cruises run seasonally through October. Bring a light layer for the open-air upper deck.",
          links: {
            web: "https://cruiseri.com/cruises-tours/"
          }
        },
        {
          id: "n-ocean-drive",
          name: "Ocean Drive",
          cat: "sight",
          town: "Newport, RI",
          lat: 41.4519,
          lng: -71.3536,
          label: "Scenic drive",
          by: "car",
          addr: "Ocean Ave, Newport, RI 02840",
          q: "Ocean Drive Brenton Point State Park Newport RI",
          desc: "Ten-mile coastal loop around the southern tip of Aquidneck Island passing Fort Adams, Brenton Point State Park, rocky coves, and oceanfront estates.",
          tip: "Pull off at Brenton Point State Park for wide Atlantic views and free parking.",
          links: {
            web: "https://www.destinationnewport.com/recreation/newport-ri-ocean-drive.asp",
            webLabel: "Guide"
          }
        },
        {
          id: "n-cliff-walk",
          name: "Cliff Walk",
          cat: "sight",
          town: "Newport, RI",
          lat: 41.4672,
          lng: -71.3021,
          label: "Coastal walk",
          by: "car",
          addr: "119 Memorial Blvd to Bellevue Ave, Newport, RI 02840",
          q: "Newport Cliff Walk Forty Steps Newport RI",
          desc: "A 3.5-mile public coastal trail pairing dramatic Atlantic shoreline views on one side with the back lawns of Gilded Age mansions on the other.",
          tip: "Free and open sunrise to sunset. Metered parking is available at the end of Narragansett Avenue (Forty Steps) and at Easton's Beach; a short damaged section has a signed street detour while repairs continue.",
          links: {
            web: "https://cliffwalk.com/",
            wiki: "https://en.wikipedia.org/wiki/Newport_Cliff_Walk"
          }
        },
        {
          id: "n-mooring",
          name: "The Mooring Seafood Kitchen & Bar",
          cat: "food",
          town: "Newport, RI",
          lat: 41.4856,
          lng: -71.3167,
          label: "Dinner",
          by: "car",
          addr: "1 Sayers Wharf, Newport, RI 02840",
          desc: "Classic waterfront New England seafood restaurant sitting right on Newport Harbor with an outdoor mahogany deck and raw bar.",
          tip: "Book a dinner table ahead, especially if you want a waterfront seat around sunset.",
          links: {
            web: "https://www.mooringrestaurant.com/"
          }
        }
      ]
    },
    {
      n: 3,
      where: "Newport · Boston",
      title: "Castle Hill, then north to Boston",
      intro: "One last Newport morning with coffee and bay views from the Adirondack chairs at Castle Hill, then the drive north to Boston for dinner and vinyl-spun cocktails.",
      from: [41.5256, -71.2923],
      items: [
        {
          id: "n-nitro-2",
          name: "The Nitro Bar (Pond Ave)",
          cat: "food",
          town: "Newport, RI",
          lat: 41.4932,
          lng: -71.3138,
          label: "Coffee",
          by: "car",
          addr: "2 Pond Ave, Newport, RI 02840",
          desc: "The Pond Avenue cafe location of The Nitro Bar, convenient on the way out toward Ocean Drive or the bridge.",
          links: {
            web: "https://thenitrocart.com/pages/contact"
          }
        },
        {
          id: "n-castle-hill",
          name: "The Lawn at Castle Hill",
          cat: "food",
          town: "Newport, RI",
          lat: 41.4638,
          lng: -71.3610,
          label: "Waterfront",
          by: "car",
          addr: "590 Ocean Drive, Newport, RI 02840",
          desc: "Sloping seaside lawn and terrace at Castle Hill Inn, dotted with white Adirondack chairs overlooking the entrance to Narragansett Bay.",
          tip: "Dining reservations open up to 30 days ahead. The outdoor lawn is seasonal and weather-dependent.",
          links: {
            web: "https://www.castlehillinn.com/dine/restaurants/the-lawn-terrace"
          }
        },
        {
          leg: "car",
          text: "Drive from Newport to Boston (about 1 hr 30 min)."
        },
        {
          id: "b-moxy",
          name: "Moxy Boston Downtown",
          cat: "stay",
          town: "Boston, MA",
          lat: 42.3502,
          lng: -71.0649,
          nights: 3,
          addr: "240 Tremont St, Boston, MA 02116",
          desc: "Compact, modern boutique hotel in Boston's Theater District, a short walk from Boston Common, Downtown Crossing, and T stations.",
          tip: "There is no on-site parking at the hotel, so plan on using a nearby downtown garage if you bring a car.",
          links: {
            web: "https://www.marriott.com/en-us/hotels/bosox-moxy-boston-downtown/overview/"
          }
        },
        { heading: "Evening in Downtown Crossing" },
        {
          id: "b-yvonnes",
          name: "Yvonne's",
          cat: "food",
          town: "Boston, MA",
          lat: 42.3554,
          lng: -71.0616,
          label: "Dinner",
          addr: "2 Winter Pl, Boston, MA 02108",
          desc: "Low-lit modern supper club tucked into the historic former Locke-Ober space, serving shareable plates and craft cocktails.",
          tip: "Reservations are for supper only (not cocktails alone) and carry a per-person fee for late cancellations within 12 hours.",
          links: {
            web: "https://www.yvonnesboston.com/"
          }
        },
        {
          id: "b-temple",
          name: "Temple Records",
          cat: "drinks",
          town: "Boston, MA",
          lat: 42.3552,
          lng: -71.0619,
          label: "Listening bar",
          addr: "17 Temple Pl, Boston, MA 02111",
          desc: "Intimate vinyl listening lounge and cocktail bar right around the corner from Yvonne's, pairing Japanese-inspired drinks with records spun behind the bar.",
          tip: "Closed Sundays. Walk-ins are welcome, or reserve on Resy (note the 24-hour cancellation policy).",
          links: {
            web: "https://www.templerecordsbar.com/location/temple-records/"
          }
        }
      ]
    },
    {
      n: 4,
      where: "Boston",
      title: "The Gardner Museum, parks, and the North End",
      intro: "A classic Boston walking day: starting in the Fenway at the Gardner Museum's Venetian courtyard, strolling across the Common and Public Garden, grabbing warm cider donuts, and ending in the North End.",
      from: [42.3502, -71.0649],
      items: [
        {
          id: "b-gardner",
          name: "Isabella Stewart Gardner Museum",
          cat: "sight",
          town: "Boston, MA",
          lat: 42.33861,
          lng: -71.09889,
          label: "Museum",
          addr: "25 Evans Way, Boston, MA 02115",
          desc: "Venetian-style palazzo built around a lush, skylit courtyard garden housing Isabella Stewart Gardner's art collection—arranged permanently as she left it.",
          tip: "Closed Tuesdays. Timed-entry tickets sell out fast on weekends, so book online ahead of time. Easy ride on the Green Line E branch.",
          links: {
            web: "https://www.gardnermuseum.org/visit",
            tickets: "https://www.gardnermuseum.org/visit/admissions",
            wiki: "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner_Museum"
          }
        },
        {
          id: "b-common",
          name: "Boston Common & Public Garden",
          cat: "sight",
          town: "Boston, MA",
          lat: 42.3546,
          lng: -71.0678,
          label: "Parks",
          addr: "Tremont St & Charles St, Boston, MA 02116",
          desc: "Side-by-side downtown landmarks: Boston Common (America's oldest public park, founded in 1634) and the flowery Public Garden (America's first public botanical garden, established in 1837).",
          links: {
            web: "https://www.boston.gov/parks/public-garden",
            wiki: "https://en.wikipedia.org/wiki/Boston_Common"
          }
        },
        {
          id: "b-market",
          name: "Boston Public Market (Red Apple Farm)",
          cat: "shop",
          town: "Boston, MA",
          lat: 42.36204,
          lng: -71.05690,
          label: "Market & donuts",
          addr: "100 Hanover St, Boston, MA 02108",
          desc: "Year-round indoor market showcasing New England food producers—head to the Red Apple Farm stall inside for warm apple cider donuts and cider.",
          tip: "Open daily right next to Haymarket T station and a quick walk into the North End.",
          links: {
            web: "https://bostonpublicmarket.org/vendors/red-apple-farm/",
            webLabel: "Red Apple Farm",
            wiki: "https://bostonpublicmarket.org/visit/",
            wikiLabel: "Market Info"
          }
        },
        {
          id: "b-modern",
          name: "Modern Pastry",
          cat: "food",
          town: "Boston, MA",
          lat: 42.3632,
          lng: -71.0547,
          label: "Bakery",
          addr: "257 Hanover St, Boston, MA 02113",
          desc: "Long-running family-owned Italian bakery on Hanover Street famous for cannoli filled to order, cookies, and cakes.",
          tip: "Bring cash just in case—Modern Pastry has a longstanding cash-only reputation at the counter, and lines move quickly even when they stretch onto the sidewalk.",
          links: {
            web: "https://modernpastry.com/pages/visit-our-store"
          }
        },
        {
          id: "b-north-end",
          name: "North End",
          cat: "sight",
          town: "Boston, MA",
          lat: 42.3647,
          lng: -71.0542,
          label: "Neighborhood",
          addr: "Hanover St & Salem St, Boston, MA 02113",
          desc: "Boston's oldest residential neighborhood and Little Italy, packed with narrow brick streets, Italian restaurants, espresso bars, and Freedom Trail stops like the Old North Church.",
          links: {
            wiki: "https://en.wikipedia.org/wiki/North_End,_Boston"
          }
        }
      ]
    },
    {
      n: 5,
      where: "Boston · Salem",
      title: "Museum of Fine Arts and a trip to Salem",
      intro: "A morning at one of the largest art museums in the country, followed by an afternoon trip up the North Shore to Salem.",
      from: [42.3502, -71.0649],
      items: [
        {
          id: "b-mfa",
          name: "Museum of Fine Arts, Boston",
          cat: "sight",
          town: "Boston, MA",
          lat: 42.3394,
          lng: -71.0942,
          label: "Museum",
          addr: "465 Huntington Ave, Boston, MA 02115",
          desc: "Encyclopedic art museum housing more than 450,000 works spanning ancient Egypt, Asia, European Impressionism, and the Art of the Americas.",
          tip: "Closed Tuesdays; open late on Thursdays and Fridays. General admission covers the main collection, while some special exhibitions require a timed ticket.",
          links: {
            web: "https://www.mfa.org/visit",
            wiki: "https://en.wikipedia.org/wiki/Museum_of_Fine_Arts,_Boston"
          }
        },
        {
          leg: "train",
          text: "Head up to Salem (about 30 min on the MBTA Commuter Rail from North Station, or 45 min by car)."
        },
        {
          id: "s-salem",
          name: "Salem",
          cat: "sight",
          town: "Salem, MA",
          lat: 42.5194,
          lng: -70.8972,
          label: "Day trip",
          addr: "Downtown Salem, MA 01970",
          q: "Downtown Salem Essex Street Pedestrian Mall MA",
          desc: "Walkable coastal city north of Boston known for its 17th-century colonial history, maritime waterfront, Peabody Essex Museum, and independent shops.",
          tip: "Taking the Newburyport/Rockport Commuter Rail from Boston's North Station drops you a short walk from downtown and skips parking; weekend Commuter Rail passes are a bargain.",
          links: {
            web: "https://www.mbta.com/destinations/salem",
            webLabel: "MBTA Guide",
            wiki: "https://en.wikipedia.org/wiki/Salem,_Massachusetts"
          }
        }
      ]
    },
    {
      n: 6,
      where: "Boston",
      title: "Check out and head home",
      intro: "An unscheduled final morning in Boston before checking out and heading home.",
      from: [42.3502, -71.0649],
      items: [
        {
          leg: "car",
          text: "Check out of Moxy Boston Downtown and drive home."
        }
      ]
    }
  ],

  tips: [
    {
      title: "Car in Newport, feet and T in Boston",
      text: "Having a car makes Newport much easier—especially for staying in Middletown, looping Ocean Drive, and visiting Castle Hill. Once you reach Boston, park the car and get around on foot or on the MBTA subway (the Green Line goes straight to the Gardner and MFA).",
      link: { label: "MBTA Salem & transit guide", href: "https://www.mbta.com/destinations/salem" }
    },
    {
      title: "Parking takes a little planning",
      text: "Residence Inn in Middletown has free on-site parking, while downtown Newport lots and Cliff Walk meters fill up early on warm days. Moxy Boston Downtown has no on-site garage, so check nearby downtown garages before arriving.",
      link: { label: "Newport parking guide", href: "https://www.discovernewport.org/blog/post/the-ultimate-guide-to-parking-in-newport-ri/" }
    },
    {
      title: "Book museums and dinner ahead",
      text: "The Breakers and the Isabella Stewart Gardner Museum both use timed-entry tickets that can sell out on weekends, and Coastal Queen Cruises requires advance reservations. Note that both the Gardner and MFA are closed on Tuesdays, and Temple Records is closed on Sundays."
    },
    {
      title: "Layers, cash, and seasonal hours",
      text: "Even in late spring, the breeze off Narragansett Bay on a harbor cruise or along Ocean Drive can feel cool—bring a light jacket. Carry a little cash for North End bakeries like Modern Pastry, and check seasonal dates for Coastal Queen Cruises and The Lawn at Castle Hill."
    }
  ]
};
