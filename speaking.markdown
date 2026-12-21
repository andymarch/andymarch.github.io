---
layout: page
title: Speaking
permalink: /speaking/
---

I stand up in front of developers, security teams and product people and talk about identity: who your users are, how they prove it, and why getting that wrong costs you customers.

That has meant explaining OAuth from first principles in Paris, making the case for treating identity as code at DevSecCon in London, and showing a room full of product managers what a login page has to do with keeping customers. Some of these are conference talks, some are webinars, and one is a hands-on workshop where you leave with a working app.

# Speaker Bio

> Andy March is an engineering manager at Okta where he leads a distributed development team of engineers helping technical sellers demonstrate the impact of fantastic identity experiences.
>
> He has spent over fifteen years writing secure, intuitive software; everything from fighter planes and ATMs to e-passports and customer loyalty programs. He's a firm believer that working code wins arguments and the compounding awesomeness of fixing small things.
    
# Photo

![Image of Andy
March](http://gravatar.com/avatar/d7c78f8757327b65a637aece98939f01?s=200)

The above image can be scaled to your requirements with the following url:

http://gravatar.com/avatar/d7c78f8757327b65a637aece98939f01?s=<your preferred size>.

For example:

http://gravatar.com/avatar/d7c78f8757327b65a637aece98939f01?s=100

http://gravatar.com/avatar/d7c78f8757327b65a637aece98939f01?s=250

An uncompressed version can be found [here](/assets/img/andymarch-speakerheadshot-uncompressed.jpg).

# Talks

All slide decks are also published on [Speaker Deck](https://speakerdeck.com/andymarch).

{% assign sorted_talks = site.data.talks | sort: "date" | reverse %}
<div class="table-wrap">
<table class="talks-table">
  <thead>
    <tr>
      <th>Date</th>
      <th>Event</th>
      <th>Talk</th>
      <th>Links</th>
    </tr>
  </thead>
  <tbody>
    {%- for talk in sorted_talks -%}
    <tr>
      <td>{{ talk.date | date: "%b %Y" }}</td>
      <td>{{ talk.event }}</td>
      <td>{{ talk.title }}</td>
      <td>
        {%- if talk.deck_url -%}<a href="{{ talk.deck_url }}">Slides</a>{%- endif -%}
        {%- if talk.deck_url and talk.video_url %} &middot; {% endif -%}
        {%- if talk.video_url -%}<a href="{{ talk.video_url }}">Video</a>{%- endif -%}
      </td>
    </tr>
    {%- endfor -%}
  </tbody>
</table>
</div>

Older talks and conferences attended are covered in the [archive]({{ "/archive/" | relative_url }}).