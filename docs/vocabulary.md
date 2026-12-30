# Woman-Owned vocabulary: the words to use when you ask an agent for something

Find the result you want below. Each section says what to put in the prompt, how you'll know it worked, and the words an
agent reads the same way you do. One right word and a page address beat a paragraph.

This repo is public, so keep private details about a business or its owner out of requests, issues and pull requests.

## Add, fix or remove a business

- **Put in the prompt:** the business's name, its own website, its city and state, and the page that says a woman founded
  or owns it.
- **Done means:** the pull request gives a source for each fact, `npm run build` passes, and the listing is on its city's
  page in the preview.
- **Example:** "Add the bakery at this website to Lexington. Use only what its own site says, name the page that says who
  owns it, and leave out anything you can't confirm."

Words:

- **listing**: one business in the directory: its card and its own page. You might say: "the entry"
- **verified**: checked against the business's own website before it's added. It isn't a certificate, and it doesn't mean
  the owner approved the listing.
- **ownership source**: the page that says a woman founded or owns the business. Without one, it isn't listed.
- **founder** and **owner**: not the same claim. "Founder" is used only when the business's own site says so.
- **category**: one of five groups, such as Food & Dining. Each listing has one.
- **Services**: the short list of what the business offers, in its own words.
- **Contact Information**: phone, email and street address, only if the business publishes them.
- **owner bio**: the "About" box for a person, on the business page.
- **closed or renamed**: say which. A closed business is removed; a renamed one keeps its page and needs a redirect from
  the old address.

## Cover a new city or category

- **Put in the prompt:** the city and state or the category, and at least one business that passes the checks.
- **Done means:** the city's page is in the preview and in the sitemap, and the counts on the home page went up.
- **Example:** "Find three businesses in Louisville that name a woman owner on their own site. List them with links for me
  to approve before you add any."

Words:

- **city page**: the page for one city, such as `/directory/lexington`. It appears with the first listing there and goes
  when the last one is removed.
- **city and category page**: one category in one city. It's made only when it has a listing.
- **slug**: the part of an address that names a city or business. Changing one breaks old links unless it's redirected.
- **city picker**: the menu at the top of the home page. It changes the headline, the count and the featured businesses.
  You might say: "the location dropdown"
- **counts**: the numbers on the home and directory pages. They come from the listings, so nobody types them in.
- **new category**: more than a new listing. The list of categories itself has to change.
- **state page**: Not here yet. One page for a whole state.
- **map**: Not here yet. Listings show an address, not a pin.

## Help people find a business on the site

- **Put in the prompt:** what a visitor is looking for, where they start, and where they get stuck.
- **Done means:** you can get from the home page to the right business in the preview, on a phone and on a computer.
- **Example:** "In the directory, let people press a category to see only those businesses. Keep the city links as they
  are."

Words:

- **Business Directory**: the page that shows every listing, at `/directory`.
- **Filters**: the box beside the directory. The cities in it are links; the categories only show a count.
- **featured business**: a listing shown on the home page for its city. It's a choice made in the listing, not a ranking.
- **business page**: one business's own page. **Learn More** on a card opens it.
- **"More in" box**: the links on a business page to others in its city and category.
- **site search**: Not here yet. There's no box to type a name into.
- **category filter**: Not here yet for the whole directory. Categories have pages only inside a city.
- **reviews and ratings**: Not here yet.
- **saved favorites**: Not here yet. Visitors have no accounts.

## Get more businesses to ask for a listing

- **Put in the prompt:** who you want to reach, what puts them off now, and what you want them to do.
- **Done means:** the button opens an email with the template filled in, on a phone and on a computer, and the wording
  promises nothing the site doesn't do.
- **Example:** "On /submit, some owners don't know what to write. Make the template shorter and give an example answer for
  each line."

Words:

- **Submit Your Business**: the page that explains how to ask for a listing. You might say: "the sign-up page"
- **email submission**: how requests arrive. The button opens the visitor's own email app; nothing is sent until they
  press send.
- **submission template**: the list of details filled in for them.
- **CTA**: the button or link you want pressed. The main ones are "Explore Directory" and "Submit Your
  Business", which goes to `/submit`. On that page, "Email Your Submission" opens the draft email.
- **online form**: Not here yet. The site collects no form data.
- **owner login**: Not here yet. Owners write in to change their listing.
- **claimed listing**: Not here yet. Nothing marks a listing its owner has confirmed.

## Change how a page looks

- **Put in the prompt:** the page's address, the section by name, phone or desktop (or both), what must not change, and a
  screenshot.
- **Done means:** you've compared the preview with the live page on a phone and on a computer.
- **Example:** "On the home page, phone only: the headline takes up the whole screen. Make it smaller, and keep desktop as
  it is."

Words:

- **hero**: the dark first section, with the city picker, headline and two buttons. You might say: "the top part"
- **stats**: the row of three numbers under the hero. You might say: "the counters"
- **business card**: the box for one business in a grid.
- **monogram**: the circle with a business's first letter, shown when it has no photo. You might say: "the placeholder"
- **business photo**: a real picture of the business. No listing has one yet, so they all show the monogram.
- **coral** and **navy**: the two brand colors. Coral is for the main buttons.
- **category tag**: the small colored label on a card.
- **mobile menu**: the menu behind the three lines on a phone. You might say: "the hamburger"
- **dark mode**: Not here yet.

## Show up on Google and in AI answers

- **Put in the prompt:** the search words, the page that should show for them, and what shows now.
- **Done means:** Search Console, same page and same number of days, before and after. Allow several weeks.
- **Example:** "For 'women owned businesses lexington ky', check which of our pages Google shows. Suggest a better title and
  description for the city page, and change nothing else."

Words:

- **page title** and **meta description**: the two lines a search engine shows for a page.
- **structured data**: facts about a business in a form search engines read. A listing counts as a local business only
  when its street address is shown. You might say: "schema"
- **sitemap**: the list of pages given to search engines. It's built from the listings.
- **llms.txt**: a plain list of the site's pages and listings, written for AI assistants.
- **indexed**: the search engine has the page and can show it.
- **IndexNow**: tells Bing and others when pages change. It doesn't reach Google.
- **canonical address**: the one version search engines should keep. Here it starts with `www.`
- **share preview**: the title and picture that appear when a link is sent. You might say: "the thumbnail"

## Write or update a guide

- **Put in the prompt:** the question it answers, who's asking, and the official sources to use.
- **Done means:** every rule, fee and deadline links to an official source, and the updated date changed with the words.
- **Example:** "Check the fees in the WBE certification guide against each certifier's own page. List what's out of date
  before changing anything."

Words:

- **guide**: a long article for women business owners, under **Resources**. You might say: "the blog post"
- **WBE**: Women's Business Enterprise, the certification the guide explains. Being listed here isn't one.
- **certifier**: the organization that grants a certification. This site doesn't.
- **NAICS code**: the number that says what kind of work a business does. Buyers search by it.
- **updated date**: when a guide's words last changed. Search engines see it, so don't change it for nothing.
- **blog**: Not here yet. Guides are the only articles.

## Fix something broken or slow

- **Put in the prompt:** the page's address, phone or computer, what you did and what you saw.
- **Done means:** `npm run lint`, `npx tsc --noEmit` and `npm run build` pass, and the problem is gone in the preview.
- **Example:** "On my phone, the email button on /contact does nothing. Find out why and tell me what visitors without an
  email app should see."

Words:

- **preview**: a copy of the site for one pull request. You might say: "the test link"
- **production**: the live site. Merging to `main` publishes it.
- **broken link**: a link to a page that's gone. Say which page it was on.
- **Lighthouse**: the test that scores speed, accessibility and SEO out of 100. It runs only when someone starts it.
- **accessibility**: whether people using a keyboard or a screen reader can use the page.
- **automated tests**: Not here yet. The checks cover code style, types and the build, so look at the page yourself.
