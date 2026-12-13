import type { ImageMetadata } from "astro";
import { Show } from "solid-js";
import Card from "@/components/base/Card";
import LinkButton from "@/components/base/LinkButton";
import type { Link } from "@/types/link";

type Props = {
	title: string;
	thumbnail?: ImageMetadata;
	tags: string[];
	description: string;
	links: Link[];
};

const WorkCard = (props: Props) => (
	<Card>
		<h3 class="text-xl font-display leading-none">{props.title}</h3>
		<Show when={props.thumbnail}>
			{(thumbnail) => <img src={thumbnail().src} alt=""></img>}
		</Show>
		<div class="flex flex-col gap-2">
			<div class="flex gap-2">
				{props.tags.map((tag) => (
					<div class="text-xs font-display text-white dark:text-black bg-black dark:bg-white px-2 h-6 flex items-center">
						{tag}
					</div>
				))}
			</div>
			<p>{props.description}</p>
		</div>
		<div class="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] items-center gap-4">
			{props.links.map((link) => (
				<LinkButton
					href={link.href}
					icon={link.icon}
					color={link.color}
					label={link.name}
				/>
			))}
		</div>
	</Card>
);

export default WorkCard;
