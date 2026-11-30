import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {posts} from '../public/blog-data.mjs';
import {post} from '../public/posts/short-video-story.mjs';

const read = path => readFileSync(new URL('../public/' + path, import.meta.url), 'utf8');
for (const lang of ['fa', 'en']) {
  test('the new ' + lang + ' magazine edition ships the editable film and the reported figures', () => {
    assert.equal(posts.filter(p => p.slug === post.slug).length, 1);
    const html = read('reading/' + lang + '/' + post.slug + '.html');
    assert.ok(html.includes('dir="' + (lang === 'fa' ? 'rtl' : 'ltr') + '"'));
    assert.ok(html.includes('edition-hero'));
    assert.ok(html.includes('journal-reading.css'));
    const desk = post.sections.flatMap(s => s.blocks).find(b => b.type === 'editing-strip');
    assert.equal((html.match(/type="radio" name="lunch-cut-/g) || []).length, 5);
    for (const [i, frame] of desk.frames.entries()) {
      const key = desk.id + '-' + lang + '-' + frame.id;
      const radio = html.match(new RegExp('<input[^>]*id="' + key + '"[^>]*>'))?.[0];
      assert.ok(radio?.includes('aria-controls="' + key + '-panel"'));
      assert.equal(radio.includes(' checked'), i === 0);
      assert.ok(html.includes('for="' + key + '"'));
      assert.ok(html.includes('id="' + key + '-panel"'));
      assert.ok(html.includes(frame[lang].shot));
      assert.ok(readFileSync(new URL('../public/' + frame.src, import.meta.url)).length > 1000);
    }
    const figure = html.match(/<figure class="reported-views">([\s\S]*?)<\/figure>/)?.[1];
    assert.ok(figure);
    assert.deepEqual([...figure.matchAll(/data-views="(\d+)"/g)].map(m => Number(m[1])), [1800000, 2000000]);
    assert.ok(figure.includes(lang === 'fa' ? '۲۰۰ تا ۳۰۰' : '200–300'));
    assert.ok(figure.includes('<table>'));
    assert.ok(html.includes('https://x.com/tuanle/status/2127094045239566601'));
    assert.ok(read('blog.' + lang + '.html').includes('article.html?post=short-video-story&amp;lang=' + lang));
    for (const other of ['cold-traffic-ad', 'ai-model-market']) {
      assert.ok(!read('reading/' + lang + '/' + other + '.html').includes('class="edition-hero"'));
    }
  });
}
