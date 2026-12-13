import { IHomeProps } from '../../pages'
import { FirstImageLeft } from './business-graphics-data'

export interface IHomeWordpress {
	news: NewsPosts
	kreativ: KreativIllustration
	illustration: KreativIllustration
	businessGraphics: BusinessGraphics
	nodeByUri: NodeByUri
	events?: { nodes: { title: string }[] }
}

interface NodeByUri {
	landingAboutMe: LandingAboutMe
}

interface LandingAboutMe {
	welcomeHeadline: string
	welcomeText: string
}

interface NewsPosts {
	nodes: CategoryNode[]
}

interface KreativIllustration {
	nodes: KINode[]
}

interface BusinessGraphics {
	bilderBusinessGraphics: BilderBusinessGraphics
}

interface BilderBusinessGraphics {
	homeImage: FirstImageLeft
}

interface CategoryNode {
	title: string
	postsadditionals: Postsadditionals
	featuredImage: FeaturedImage
}

interface KINode {
	featuredImage: FeaturedImage
	categories: Categories
}

interface FeaturedImage {
	node: Node
}

interface Categories {
	nodes: CategoryNode[]
}

interface CategoryNode {
	name: string
}

interface Node {
	altText: string
	title: string
	sourceUrl: string
	mediaDetails?: {
		width: number
		height: number
	}
}

interface MediaDetails {
	height: number
	width: number
}

interface Postsadditionals {
	customexcerpt: string
	link: Link
}

interface Link {
	url: string
	target: string
	title: string
}

export function mapHomeProps(data: IHomeWordpress): IHomeProps {
	const {
		news: { nodes },
		kreativ,
		illustration,
		businessGraphics,
		nodeByUri: { landingAboutMe },
		events,
		...rest
	} = data

	const homeProps: IHomeProps = {
		news: nodes[0]
			? {
					image: nodes[0].featuredImage
						? {
								src: nodes[0].featuredImage.node.sourceUrl,
								title: nodes[0].featuredImage.node.title,
								alt: nodes[0].featuredImage.node.altText,
								fill: false,
								width: nodes[0].featuredImage.node.mediaDetails?.width,
								height: nodes[0].featuredImage.node.mediaDetails?.height,
								sizes: '(min-width:1440) 25vw, (min-width:1140) 33vw, 70vw',
						  }
						: null,
					headline: {
						text: nodes[0].title,
					},
					content: nodes[0].postsadditionals.customexcerpt ? nodes[0].postsadditionals.customexcerpt : null,
					link: nodes[0].postsadditionals.link
						? {
								href: nodes[0].postsadditionals.link.url,
								label: 'Weiterlesen',
								target: nodes[0].postsadditionals.link.target,
						  }
						: null,
			  }
			: null,
		services: {
			images: [
				{
					src: illustration.nodes[0] ? illustration.nodes[0].featuredImage.node.sourceUrl : '/assets/img/fallback.jpg',
					alt: illustration.nodes[0].featuredImage.node.altText,
					title: illustration.nodes[0].featuredImage.node.title,
					sizes: '(min-width: 768px) 375px, 100vw',
					link: {
						href: '/illustration',
					},
					hoverOverlay: illustration.nodes[0] ? illustration.nodes[0].categories.nodes[0].name : 'Illustration',
				},
				{
					src: businessGraphics.bilderBusinessGraphics.homeImage ? businessGraphics.bilderBusinessGraphics.homeImage.sourceUrl : '/assets/img/fallback.jpg',
					alt: businessGraphics.bilderBusinessGraphics.homeImage.altText,
					title: businessGraphics.bilderBusinessGraphics.homeImage.title,
					link: {
						href: '/business-graphics',
					},
					hoverOverlay: 'Business Graphics',
					sizes: '(min-width: 768px) 375px, 100vw',
					objectFit: 'contain',
				},
				{
					src: kreativ.nodes[0] ? kreativ.nodes[0].featuredImage.node.sourceUrl : '/assets/img/fallback.jpg',
					alt: kreativ.nodes[0].featuredImage.node.altText,
					title: kreativ.nodes[0].featuredImage.node.title,
					link: {
						href: '/kreativ',
					},
					hoverOverlay: kreativ.nodes[0] ? kreativ.nodes[0].categories.nodes[0].name : 'Kreativ',
					sizes: '(min-width: 768px) 375px, 100vw',
				},
			],
		},
		welcome: landingAboutMe
			? {
					headline: landingAboutMe.welcomeHeadline
						? {
								text: landingAboutMe.welcomeHeadline,
						  }
						: null,
					text: landingAboutMe.welcomeText ? landingAboutMe.welcomeText : null,
			  }
			: null,
		// no upcoming events -> nodes is empty; undefined is not allowed in getStaticProps
		workshop: events?.nodes?.[0] ?? null,
	}

	return homeProps
}
