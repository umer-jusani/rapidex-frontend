export const getPageParam = (url) =>
  parseInt(new URL(url).searchParams.get("page")) || 1;
export const createQueryParams = (params) => {
  if (!params) {
    return null;
  }
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      searchParams.append(key, value);
    }
  }

  return searchParams.toString();
};
