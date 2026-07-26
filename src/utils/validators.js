/**
 * Form Validation Utility Helpers
 * Formats checks for fields matching input requirements.
 */

/**
 * Validates student/parent names
 * @param {string} name 
 * @returns {string} Error message, empty if valid
 */
export function validateName(name) {
  if (!name || name.trim() === '') {
    return 'Full name is required'
  }
  if (name.trim().length < 3) {
    return 'Name must be at least 3 characters long'
  }
  const nameRegex = /^[a-zA-Z\s]+$/
  if (!nameRegex.test(name)) {
    return 'Name can only contain alphabetical letters and spaces'
  }
  return ''
}

/**
 * Validates standard 10-digit Indian contact phone numbers
 * @param {string} phone 
 * @returns {string} Error message, empty if valid
 */
export function validatePhone(phone) {
  if (!phone || phone.trim() === '') {
    return 'Mobile phone number is required'
  }
  const cleanPhone = phone.trim()
  const phoneRegex = /^[6-9]\d{9}$/
  if (!phoneRegex.test(cleanPhone)) {
    return 'Please enter a valid 10-digit mobile number (e.g. 7055582117)'
  }
  return ''
}

/**
 * Validates selected admissions grade level
 * @param {string} grade 
 * @returns {string} Error message, empty if valid
 */
export function validateGrade(grade) {
  if (!grade || grade === '' || grade === 'Select a Grade') {
    return 'Please select a class/grade level'
  }
  return ''
}
