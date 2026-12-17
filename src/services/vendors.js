import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  writeBatch,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// Listen to approved vendors.
export function subscribeToVendors(onData, onError) {
  const approvedVendors = query(
    collection(db, 'vendors'),
    where('approved', '==', true),
  )

  return onSnapshot(
    approvedVendors,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function subscribeToMyVendor(uid, onData, onError) {
  const myVendors = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid),
  )

  return onSnapshot(myVendors, (snapshot) => {
    const vendor = snapshot.docs[0]
    onData(vendor ? { id: vendor.id, ...vendor.data() } : null)
  }, onError)
}

export function subscribeToPendingVendors(onData, onError) {
  const pendingVendors = query(
    collection(db, 'vendors'),
    where('approved', '==', false),
  )

  return onSnapshot(pendingVendors, (snapshot) => {
    onData(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
  }, onError)
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })

  await batch.commit()
}

// Listen to one vendor.
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snapshot) =>
      onData(
        snapshot.exists()
          ? { id: snapshot.id, ...snapshot.data() }
          : null,
      ),
    onError,
  )
}

export function subscribeToMenu(
  vendorId,
  onData,
  onError,
  selectedTags = [],
) {
  const menuRef = collection(db, 'vendors', vendorId, 'menu')

  const menuQuery = selectedTags.length > 0
    ? query(
        menuRef,
        where('tags', 'array-contains-any', selectedTags.slice(0, 10)),
      )
    : menuRef

  return onSnapshot(
    menuQuery,
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        })),
      ),
    onError,
  )
}

// Copy vendors and their menus into Firestore.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor)

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }

  await batch.commit()
}

export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(doc(db, 'vendors', vendorId), { isOpen })
}

export function addMenuItem(vendorId, item) {
  return addDoc(collection(db, 'vendors', vendorId, 'menu'), {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  })
}

export function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), {
    available,
  })
}

export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))
}

export function setItemTags(vendorId, itemId, tags) {
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { tags })
}