import { Title } from "@solidjs/meta";
import { Show, type JSX, type ParentProps } from "solid-js";

/** A page other than the home page: a title and a sentence in the sky, then the content. */
export const Page = (props: ParentProps<{ title: string; summary: string; name: string }>) => (
  <div class={`page page-${props.name}`}>
    <Title>{props.title} - Jean-Romain Luttringer</Title>
    <div class="hero">
      <h1>{props.title}</h1>
      <p>{props.summary}</p>
    </div>
    <div class="content">{props.children}</div>
  </div>
);

export const Section = (props: ParentProps<{ id: string; title: string; lead?: JSX.Element }>) => (
  <section class="section" id={props.id}>
    <div class="section-title">
      <h2>{props.title}</h2>
      <Show when={props.lead}>
        <p class="lead">{props.lead}</p>
      </Show>
    </div>
    <div>{props.children}</div>
  </section>
);

/** One line of a list. `label` is on the left: a year, a level... */
export const Entry = (props: ParentProps<{ label?: JSX.Element; title: JSX.Element; id?: string }>) => (
  <article class="entry" id={props.id}>
    <p class="entry-key">{props.label}</p>
    <div>
      <h3>{props.title}</h3>
      {props.children}
    </div>
  </article>
);

export const External = (props: ParentProps<{ href: string }>) => (
  <a href={props.href} target="_blank" rel="noopener noreferrer">
    {props.children}
  </a>
);
