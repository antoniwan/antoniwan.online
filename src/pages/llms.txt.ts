import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { sections } from '../data/links';
import { principles } from '../data/principles';
import { projectCategories, projects, workForOthers } from '../data/projects';
import { workAreas } from '../data/work';
import { books } from '../data/books';
import { getMovieCollection } from '../data/movies';
import { games } from '../data/games';

/** `/llms.txt` (https://llmstxt.org): this site for AI agents, built from the same data as the pages. */
export const GET: APIRoute = async () => {
  const { snapshot: movies } = await getMovieCollection();
  const count = (n: number) => n.toLocaleString('en-US');
  const url = (path: string) => new URL(path, SITE.url).href;
  const section = (id: string) => sections.find((s) => s.id === id);
  const list = (id: string) =>
    (section(id)?.items ?? [])
      .map((item) => `- [${item.label}](${item.href})${item.note ? `: ${item.note}` : ''}`)
      .join('\n');

  const body = `# ${SITE.name}

> ${SITE.tagline}

${SITE.name} (${SITE.handle}) is a technical program manager at Stanley Black & Decker and a member of SBD Digital, the team behind its websites and apps and the services behind them. There he is the product owner for the AI innovation group and one of the technical people in the product design group. He is a former CTO who no longer writes code himself: he directs AI agents that write it, and makes the product, design, and judgment calls. He is learning to make games (Chronicle of Remembrance, a 3D action RPG in a world of blocks, Uplift, a tower game in the browser, Lifesworn, an action RPG in Godot that is paused for now, Cute Dragons X, a cozy dragon game for kids, Rescue Copter X, an arcade rescue game, and The Object, a browser art piece about first contact), makes tools for painting and practising music (Sky First Oil Painting, Fermata, Keys Wizard, Jam Buddy X), made Unblinking, a desktop companion in Rust that watches you through your webcam without going online, writes essays at Notes, is writing novels and more books, builds small web things, and makes music. Born in Puerto Rico, based in Florida, a father.

This is his personal site: who he is, how he works, what he builds, and where else he is. It has no contact form. For consulting or any business matter, go to ${SITE.company.name}, his company. His personal email is ${SITE.email}.

Principles: ${principles.map((p) => p.title).join('; ')}.

## Site

- [Home](${url('/')}): who he is, the latest essays, his games, apps and tools, and picture books, and every link
- [About](${url('/about')}): his work at Stanley Black & Decker, background, what he makes, how he works and his principles, and the company
- [Collections](${url('/collections')}): what he is reading, watching, and playing lately, with the way into the three catalogues: books, movies, and games
- [Books](${url('/collections/books')}): searchable reading library of ${count(books.length)} books, each marked read, reading, to read, or abandoned; public data at ${url('/collections/books.json')}
- [Movies](${url('/collections/movies')}): recent public Letterboxd watches and a growing saved list of ${count(movies.movies.length)} films, not a complete viewing history; public data at ${url('/collections/movies.json')}
- [Games](${url('/collections/games')}): play log of ${count(games.games.length)} games, each playing, played, or up next, with platforms and hours marked by how far they can be trusted (tracked, estimate, or at least), not a complete record of time played; what he is playing now at the top; titles link to Wikipedia, to Steam where sold there, and to his Notes review where he wrote one; public data at ${url('/collections/games.json')}
- [Cookbook](https://cookbook.antoniwan.online/): family recipes in English and Spanish, with its own public home
- [Projects](${url('/projects')}): the things he makes and still runs, his games, apps, and picture books first (each is listed under Projects below), and the work he did for others: ${workForOthers.flatMap(group => group.entries).map(entry => entry.title).join('; ')}

## Projects

In his words. Uplift (https://uplifttowergame.com/llms.txt), Lifesworn (https://lifesworn.com/llms.txt), The Object (https://the-object.antoniwan.online/llms.txt), Keys Wizard (https://keys.antoniwan.online/llms.txt), Sky First Oil Painting (https://sfop.stronghandssoftheart.com/llms.txt), and Cute Dragons X (https://cute-dragons-x.stronghandssoftheart.com/llms.txt) have their own llms.txt.

${projectCategories
  .map(
    (category) =>
      `### ${category.title}\n\n${projects
        .filter((project) => project.category === category.id)
        .map((project) => `- [${project.title}](${url(project.href)}): ${project.subtitle ? `${project.subtitle}. ` : ''}${project.body}${project.repo ? ` Source: ${project.repo}.` : ''}${(project.alsoOn ?? []).map((place) => ` Also on ${place.name}: ${place.href}.`).join('')}`)
        .join('\n')}`,
  )
  .join('\n\n')}

## Writing

- [Notes](${SITE.notesUrl}/llms.txt): every essay, with a markdown copy of each
${list('writing')
  .split('\n')
  .filter((line) => !line.startsWith('- [Notes]'))
  .join('\n')}

## Work at Stanley Black & Decker

In his words:

${workAreas.map((area) => `- ${area.title}: ${area.body}`).join('\n')}

## Company

- [${SITE.company.name}](${SITE.company.llmsUrl}): his company; it publishes his games, picture books, and free tools, takes consulting work, and plans to sell soap in early 2027
- [Consulting](${SITE.company.consultingUrl}): AI and engineering consulting, and the only contact form

## Picture books

${list('books')}

## Elsewhere

${list('elsewhere')}

## Profiles

${list('profiles')}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
