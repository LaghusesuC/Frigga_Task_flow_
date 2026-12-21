export function getApiError(error) {
  if (error.response?.data?.message) {
    return error.response.data.message
  }

  if (error.request) {
    return 'Unable to reach the TaskFlow API. Check that the backend is running.'
  }

  return error.message || 'Something went wrong. Please try again.'
}
