---
layout: default
title: about
permalink: /
nav: true
nav_order: 0
---

<link rel="stylesheet" href="{{ '/assets/css/personal.css' | relative_url }}?v=2">
<div class="nc-home">
<section class="nc-intro" aria-labelledby="nc-name">
  <header class="nc-header">
    <h1 id="nc-name"><strong>Nicolas</strong> Constant</h1>
    <p class="nc-subtitle">Talent Lead at Kog · AI &amp; Technical Recruiting · Paris, France</p>
  </header>
  <div class="nc-grid">
    <div class="nc-bio">
<p>I'm a Talent Lead at <a href="https://kog.ai">Kog</a>, an AI startup based in Paris, where I specialize in recruiting GPU Engineers, Research Engineers and Compiler Engineers.</p>
<p>I work closely with our engineering and research teams to understand the technical challenges behind each hire, identify exceptional talent and build relationships with candidates across highly specialized technical communities.</p>
<p>I believe great recruiting starts with trust. I take the time to understand candidates' motivations, prepare them for interviews, address their concerns and provide honest, detailed feedback, regardless of the outcome.</p>
<p>Beyond hiring, I'm interested in how AI companies build their technical teams from the ground up and how recruiters can become genuine partners to founders and engineering leaders.</p>
    </div>
    <figure class="nc-portrait">
      <img src="{{ '/assets/img/nicolas-constant.jpg' | relative_url }}" alt="Nicolas Constant" width="640" height="800">
    </figure>
  </div>
</section>
<section class="nc-section">
  <h2>What I write about</h2>
<p>I started this blog to document my day-to-day experience recruiting in AI.</p>
<p>Writing gives me an opportunity to reflect on the challenges I face, share what I learn along the way and keep track of how my approach to recruiting evolves over time.</p>
<p>It's also a way to explore how AI hiring itself is changing and what that means for the people building technical teams.</p>
<p>Everything I share here reflects my own experiences, observations and opinions. These articles are personal reflections, not universal truths, and my perspective will naturally evolve as I continue to learn.</p>
</section>
{% if site.posts.size > 0 %}
<section class="nc-section nc-articles">
  <h2>Latest articles</h2>
  {% for post in site.posts limit:3 %}
  <article class="nc-article">
    <p class="nc-date"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time> · {{ post.content | number_of_words | divided_by: 200 | plus: 1 }} min read</p>
    <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
    {% if post.description %}<p>{{ post.description | escape }}</p>{% endif %}
  </article>
  {% endfor %}
  <a class="nc-all" href="{{ '/blog/' | relative_url }}">View all articles &rarr;</a>
</section>
{% endif %}
<section class="nc-section nc-contact">
  <h2>Get in touch</h2>
  <p><a href="https://www.linkedin.com/in/nicolas-constant1/"><i class="fa-brands fa-linkedin" aria-hidden="true"></i> LinkedIn</a></p>
  <p><a href="mailto:nicocnstnt78&#64;gmail.com"><i class="fa-solid fa-envelope" aria-hidden="true"></i> nicocnstnt78&#64;gmail.com</a></p>
</section>
</div>
