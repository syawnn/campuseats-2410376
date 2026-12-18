# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): ChatGPT
- What I asked for: I asked for guidance to complete the CampusEats Week 1 lab step by step and help troubleshoot a blank page.
- What I kept, changed or rejected, and why: I followed the lab code and used the AI explanations to understand each step. I also tested the components one by one to find the cause of the blank page.
- One thing the AI got wrong and how I fixed it: The first suggested App.jsx resulted in a blank page because there was a problem in my VendorCard component. I tested each component separately and corrected VendorCard.jsx.

## Week 2
- Tool(s): ChatGPT
- What I asked for: I asked for step-by-step guidance to complete the CampusEats Week 2 tasks, including menu data, props, list rendering, vendor switching, state and the cart count. I also asked for help troubleshooting when the cart count did not appear to increase.
- What I kept, changed or rejected, and why: I followed the lab structure and used the explanations to understand how props, map(), useState, events, and the cart work together. During troubleshooting, I checked each component separately and used the browser Console to confirm that the Add to cart event was working.
- One thing the AI got wrong and how I fixed it: The AI initially suspected that the problem could be in MenuList, MenuItemCard, or Header, but those files were correct. I checked them one by one and used console.log() to trace the event and cart state. After confirming the cart was updating, I removed the temporary debugging code.

## Week 3
- Tool(s): ChatGPT
- What I asked for: Step-by-step help with fetching vendor data, cart quantities, totals, checkout validation, dietary filters and combining classmates’ menu data.
- What I kept or changed: I used the lab structure and completed its TODO sections. I kept Vegetarian and Dairy-free checkboxes for my personal feature and credited the classmates who shared their vendor data.
- One thing the AI got wrong: The AI suggested displaying all vendor tags as checkboxes, including Spicy and Sweet. I changed this to show only Vegetarian and Dairy-free to keep the feature focused on dietary filters.


## Week 4
- Tool(s): ChatGPT
- What I asked for: Step-by-step help with custom hooks, cart context, React Router and dietary filters in the URL. I also asked for explanations of the code and where to place it.g
- What I kept or changed: I followed the lab requirements, extracted useLocalStorage and useVendors, shared cart data through context, created routed pages and saved selected dietary tags in the URL.
- One thing the AI got wrong: The AI gave an example using useCart() without clearly explaining where it should go. I asked for clarification before adding it to my code.


## Week 5 – Firebase Authentication

- Tool used: ChatGPT.
- What I asked: Guidance on Firebase setup, authentication,
  protected routes, header styling, and saving dietary preferences.
  I also asked for explanations of the code.
- What I kept or changed: I added AuthContext, useAuth,
  AuthProvider, login and registration pages, friendly error
  messages, and protected cart and orders routes. I added a
  clearCart function and saved dietary preferences per user.
  I adjusted the header CSS to match my preferred design.
- One thing the AI got wrong: The suggested header styling
  needed further adjustment because the Log out button became
  difficult to see. I corrected its text colour and removed
  the border and background.



## Week 6

- Tool used: ChatGPT.
- What I asked: I asked for step-by-step help connecting Firestore,
  seeding vendors and menus, saving orders, adding live listeners,
  changing pickup times, cancelling orders, and implementing the
  dietary filter query. I also asked for code explanations, testing
  steps and improvements to the Orders page design.
- What I kept or changed: I used the suggested services and hooks,
  adapted my existing pages and kept my dietary filters. I also added
  compact order cards, status badges and better spacing for the order
  action controls.
- One thing the AI got wrong: The AI initially kept filtering items
  in React using every(), which required all selected tags to match.
  The Week 6 task required a Firestore array-contains-any query.
  This was corrected so items matching any selected tag are returned.


  ## Week 7

- Tool used: ChatGPT.
- What I asked: Help with student, vendor, and admin roles, Firestore rules,
  the vendor dashboard, and my dietary tags feature.
- What I kept or changed: I used the suggested role checks and Firestore
  queries. I changed the dashboard layout to match the lab example and tested
  which requests were allowed or denied in Rules Playground.
- One thing the AI missed: The first fix only changed the vendor query.
  The page still failed because the published Firestore test rules had
  expired. I checked the Rules tab and published the new rules.

## Week 8

- Tool used: ChatGPT.
- What I kept or changed: I kept my existing CampusEats features and cart logic. For Lab 8, I used React Profiler to compare re-renders before and after the changes, added memo, useCallback, and useMemo, and set up lazy loading for the Dashboard, Admin, and Seed pages. I added Vitest tests for checkout validation, menu item cards, protected routes, and my dietary tag filter. I also deployed CampusEats to Firebase Hosting, checked that direct links worked, and prepared my M2 screenshots and reflection before committing and tagging my Week 8 work.
- One thing AI got wrong: ChatGPT told me to open the Profiler tab before checking whether React Developer Tools was available. I could only see Chrome’s Performance tab, so I had to check the React extension first.
