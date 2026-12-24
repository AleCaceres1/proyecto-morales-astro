import { mediaUrl, safeLink } from './urls';
const STRAPI_URL = import.meta.env.PUBLIC_STRAPI_URL;

export async function getHomeSlides(lang: string) {
  const url = `${STRAPI_URL}/api/home-slides?populate=*&locale=${lang}&sort=Order:asc&filters[active][$eq]=true`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Error fetching home slides: ' + response.status);
  }

  const json = await response.json();

  return json.data.map((item: any) => {
    const desktopImage = item.desktopImage?.url;
    const mobileImage = item.mobileImage?.url;

    return {
      title: item.title,
      subtitle: item.subtitle,
      buttonText: item.buttonText,
      buttonLink: safeLink(item.buttonLink) || '#',
      image: mediaUrl(desktopImage, STRAPI_URL),
      mobileImage: mediaUrl(mobileImage, STRAPI_URL),
    };
  });
}