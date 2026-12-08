import { useLayoutEffect, useState } from 'react';
import { Bookshelf } from './bookshelf.tsx';

// Albums are authored in content/sections/albums.html as plain <article data-book> elements,
// which are also the no-script version. Each becomes a book; its body becomes the pages.
function readBooks(scope) {
  return [...scope.querySelectorAll('[data-book]')].map((article, i) => {
    const pages = article.querySelector('[data-book-pages]');
    return {
      id: article.id || `album-${i + 1}`,
      title: article.querySelector('h3')?.textContent.trim() ?? '',
      author: article.dataset.author ?? 'Kerolos',
      label: article.dataset.label,
      cloth: article.dataset.cloth ?? '#5b2a2c',
      foil: article.dataset.foil ?? '#ead6a4',
      height: Number(article.dataset.height) || undefined,
      width: Number(article.dataset.width) || undefined,
      blurb: article.querySelector('[data-book-blurb]')?.textContent.trim() ?? '',
      // Trusted, first-party markup from the site's own content files.
      content: <div className="album-pages" dangerouslySetInnerHTML={{ __html: pages?.innerHTML ?? '' }} />,
    };
  });
}

export default function BookshelfIsland({ host }) {
  const scope = host.closest('[data-island-scope]');
  const [books] = useState(() => readBooks(scope));
  useLayoutEffect(() => {
    scope.classList.add('is-enhanced');
    return () => scope.classList.remove('is-enhanced');
  }, [scope]);
  if (!books.length) return null;
  return <div className="flex justify-center"><Bookshelf books={books} series="Kerolos · exempelalbum" /></div>;
}
