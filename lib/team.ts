import type {SanityImageSource} from '@sanity/image-url'
import {cache} from 'react'
import {sanityFetch} from '@/sanity/lib/fetch'
import {urlFor} from '@/sanity/lib/image'

export type TeamMember = {
  id: string
  name: string
  position?: string
  photo?: string
  photoAlt: string
}

const TEAM_MEMBERS_QUERY = /* groq */ `
  *[_type == "teamMember" && defined(name)]
    | order(coalesce(order, 9999) asc, name asc) {
      _id,
      name,
      position,
      photo,
      "photoAlt": coalesce(photo.alt, name)
    }
`

type SanityTeamMember = {
  _id: string
  name?: string
  position?: string
  photo?: SanityImageSource
  photoAlt?: string
}

function photoUrl(photo?: SanityImageSource) {
  if (!photo) return undefined

  try {
    return urlFor(photo).width(1200).height(1200).quality(90).fit('crop').url() || undefined
  } catch {
    return undefined
  }
}

export const getTeamMembers = cache(async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const items = await sanityFetch<SanityTeamMember[]>(TEAM_MEMBERS_QUERY)

    return (items ?? [])
      .filter((item): item is SanityTeamMember & {name: string} => Boolean(item.name?.trim()))
      .map((item) => ({
        id: item._id,
        name: item.name.trim(),
        position: item.position?.trim() || undefined,
        photo: photoUrl(item.photo),
        photoAlt: item.photoAlt?.trim() || item.name.trim(),
      }))
  } catch {
    return []
  }
})
