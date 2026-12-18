# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

In plain DOM code, we need to tell the browser step by step how to change the UI. In React, we describe what the UI should look like using components and JSX.

2. Why must a component name start with a capital letter?

A React component name must start with a capital letter so React can recognize it as a custom component. Lowercase names are treated as normal HTML elements.

3. What does a fragment <>...</> do, and why not just use a <div>?

A fragment <>...</> groups multiple elements together without adding an extra HTML element to the page. It is useful when we need one wrapper but do not need an additional <div>.

4. Name one benefit of splitting the UI into small components.

Splitting the UI into small components makes the code easier to understand and manage. Each component can focus on a specific part of the page, such as the Header, VendorCard, or Footer.



# Week 6 Reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself

CheckoutForm validates the form and calls handlePlaceOrder() in CartPage.
The handler calls placeOrders(user, cart, details) which groups the cart
items by vendor. It creates one order per vendor and saves all orders
together using a Firestore batch. After saving succeeds, clearCart()
empties the cart and navigate('/orders') opens the Orders page.
The useMyOrders hook calls subscribeToMyOrders() which listens to the
current user's orders using onSnapshot(). The listener calls setOrders()
when data arrives so I do not manually add the new order to state in
the checkout handler.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

Orders are stored in a top-level collection so the app can query a
student's orders across all vendors using studentUid. Each order also
stores vendorId to identify the shop. The order copies vendorName and
each item's name and price to keep a record of what was purchased.
If the shop later changes its menu names or prices, the saved order
still shows the original purchase details. This also lets the Orders
page display the information without reading every menu document.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

My personal feature is the dietary tags filter. Each menu item's tags
are stored in a tags array at vendors/{vendorId}/menu/{itemId}.
For my shop, vendorId is 2410376-wani-cafe. The subscribeToMenu()
function in src/services/vendors.js filters the menu using this line:

where('tags', 'array-contains-any', selectedTags.slice(0, 10))

The onSnapshot() listener returns matching items and updates the menu
when Firestore data changes. When no tags are selected, the query
reads all menu items.


# Week 7 reflection

1. Explain one Firestore rule

allow update: if ownsApprovedCafe()
  && request.resource.data.tags is list
  && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['tags']);


Loading older messages…
User attachment
The checkboxes are showing, but MenuManager.jsx hasn’t imported setItemTags. At the top of src/components/MenuManager.jsx, add it to your existing vendor service import:

import {
  addMenuItem,
  deleteMenuItem,
  setItemAvailable,
  setItemTags,
  subscribeToMenu,
} from '../services/vendors.js'
Also check that src/services/vendors.js contains this export:

export function setItemTags(vendorId, itemId, tags) {
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { tags })
}
Save both files, tick a dietary tag on an existing item, then refresh. The tag should stay checked if it saved to Firestore.

done
B6, Step 2 — Screenshot the dietary-tag rule
Open Firestore → Rules → Rules Playground and simulate a student trying to change the tags on the menu item you just tested.

Setting	What to enter
Simulation type	Update
Location	/vendors/VENDOR_ID/menu/ITEM_ID using the actual document IDs from Data
Authenticated	On, with a student’s UID
Document data	Set tags to an array containing a different selection, such as ["Dairy-free"] if the item currently has only Vegetarian
Click Run. You should see Denied. Capture the result with Windows + Shift + S and save it as docs/m2/fig-3-2-feature-rule.png. That’s the screenshot Lab 7 asks for as evidence that only the café owner can change its dietary tags.

done
Lab 7 — Add your Week 7 reflection
Open REFLECTION.md in your CampusEats project root and add a ## Week 7 section below your earlier weeks. The lab asks for 4–8 sentences per answer in your own words. Use this draft to get started.

1. Explain one Firestore rule

allow update: if ownsApprovedCafe()
  && request.resource.data.tags is list
  && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['tags']);

I used this rule to protect dietary tags on menu items. ownsApprovedCafe() checks that the user is signed in and owns the approved café. The second condition checks that tags is a list. The last condition checks that this rule only allows changes to tags. In Rules Playground, the update was denied when I tested it using a student’s UID.

2. Who can read and write each collection ?

Users can read and edit their own profiles while admins can promote a student to vendor. Anyone can read approved cafés, café owners can read their own applications and change their café’s opening status after approval and admins can read and approve pending applications. Anyone can read menu items from approved cafés, while the café owner can add or delete items and update their availability or dietary tags. Students can read and create their own orders and they can change the pickup time or cancel only while the order is Received. Vendors can read orders for their café and change their status, while admins can read all orders.

3. Why is hiding vendor buttons in React insufficient ?

Hiding a button controls what users see on the page. A signed-in user can still send a request directly to Firestore. Firestore Security Rules check the user’s identity and the fields they are trying to change. When I simulated a student changing a menu item, Firestore denied the request because the student did not own the café.


## Week 8

### 1. What bugs would the tests catch?

I tested that students can choose 07:00 and 22:00 for pickup. The test rejects times just before 07:00 or just after 22:00. I changed the opening time to 09:00 on purpose and saw the 07:00 test fail. I also checked that one click adds an available item once and that the button is disabled for a sold-out item. The route tests check that guests go to the login page and signed-in students can open Orders. For my dietary filter, I tested that when I select two tags, only dishes with both tags appear.

### 2. How was CampusEats deployed?

I couldn’t install the testing tools at first because the development environment blocked access to npm. After allowing network access, I installed the tools and the Firebase CLI. I set up Firebase Hosting to use the dist folder and send direct links to index.html so React Router could open the right page. After checking the Firebase login, I used Codex to run npm run deploy. This built my app and deployed the website and Firestore rules. I checked that /orders opened and that refreshing the Wani Cafe page still showed the menu. Live CampusEats site

### 3. What would I change?

I would move the dietary filter code into its own function earlier. Firestore’s array-contains-any query can show a dish even if it matches only one selected tag. When a student selects two tags, I want the menu to show only dishes that match both. A separate function makes this easier to test without signing in or loading the menu from Firebase.            
