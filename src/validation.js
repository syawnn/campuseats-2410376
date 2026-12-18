export function validateCheckout({ name, mahallah, pickupTime }) {
  const errors = {}
  if (name.trim().length < 3) errors.name = 'Enter your name (at least 3 characters).'
  if (!mahallah) errors.mahallah = 'Please select your mahallah.'
  if (!pickupTime) {
    errors.pickupTime = 'Choose a pickup time.'
  } else if (pickupTime < '07:00' || pickupTime > '22:00') {
    errors.pickupTime = 'Choose a pickup time between 07:00 and 22:00.'
  }
  return errors
}
