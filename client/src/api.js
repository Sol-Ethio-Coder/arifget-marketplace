async function get(path) {
  const res = await fetch(`/api${path}`);
  if (!res.ok) throw new Error(res.status === 404 ? 'Not found' : 'Something went wrong');
  return res.json();
}

export const getCategories = () => get('/categories');
export const getFreelancers = ({ search = '', category = '' } = {}) => {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (category) params.set('category', category);
  const qs = params.toString();
  return get(`/freelancers${qs ? `?${qs}` : ''}`);
};
export const getFreelancer = (slug) => get(`/freelancers/${slug}`);
