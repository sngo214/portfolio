---
layout: post
title: About
permalink: /about/
comments: true
show_reading_time: false
gallery_images:
 - China1.jpg
 - China2.jpg
 - China3.jpg
 - China4.jpg
 - Hawaii1.jpg
 - Hawaii2.jpg
 - Hawaii3.jpg
 - Hawaii4.jpg
 - EastCoast1.jpg
 - EastCoast2.jpg
 - EastCoast3.jpg
 - EastCoast4.jpg
---

<!-- markdownlint-disable MD033 -->
## Who am I?
I am Samuel Ngo (pronounced "no"), but I go as Sam mostly.

## As a conversation Starter: 
Here are some places I have been to (click on the boxes!)
Pictures are from WikiMedia

<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>
<script>
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container");

    // 2. Styles for the flip effect (kept here so the script is self-contained)
    var style = document.createElement("style");
    style.textContent = `
        .flip-card { perspective: 1000px; cursor: pointer; min-height: 240px; }
        .flip-inner {
            position: relative;
            width: 100%;
            height: 100%;
            min-height: inherit;
            transition: transform 0.6s;
            transform-style: preserve-3d;
        }
        .flip-card.flipped .flip-inner { transform: rotateY(180deg); }
        .flip-front, .flip-back {
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
            box-sizing: border-box;
        }
        .flip-front { position: relative; min-height: inherit; }
        .flip-back {
            position: absolute;
            inset: 0;
            transform: rotateY(180deg);
            overflow-y: auto;          /* scrolls if the notes are long */
            padding: 12px;
            text-align: left;
            white-space: pre-wrap;     /* keeps your line breaks */
            background: Canvas;
            color: CanvasText;
            border: 1px solid GrayText;
        }
    `;
    document.head.appendChild(style);

    // 3. Data rows. Put your info in "notes" (use \n for a new line).
    var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
    var living_in_the_world = [
        {"flag": "a/a4/Flag_of_the_United_States.svg", "greeting": "Hey", "description": "United States - forever",
         "name": "United States", "notes": "In total, I've been to 14 states and Puerto Rico. I most enjoyed Hawaii and Alaska."},
        {"flag": "9/9e/Flag_of_Japan.svg", "greeting": "Konnichiwa", "description": "Japan - 2 weeks",
         "name": "Japan", "notes": "This is my favorite trip I've ever taken, and I've been lucky to have taken so many."},
        {"flag": "f/fa/Flag_of_the_People%27s_Republic_of_China.svg", "greeting": "Nǐ hǎo", "description": "China - 1 week",
         "name": "China", "notes": "I went over Thanksgiving break, and it was amazing. The people and culture are very respectful, but the language barrier was so difficult to work with."},
        {"flag": "f/f2/Flag_of_Costa_Rica.svg", "greeting": "Pura vida", "description": "Costa Rica - 2 weeks",
         "name": "Costa Rica", "notes": "I travelled when I was really young, but the trip was still memorable. It was in the summer. The thing I mostly remember is throwing up."},
        {"flag": "0/03/Flag_of_Italy.svg", "greeting": "Ciao", "description": "Italy - 1 week",
         "name": "Italy", "notes": "This trip was merged with my Spain trip, but we went to 5 cities through Italy. Rome was the coolest."},
        {"flag": "9/9a/Flag_of_Spain.svg", "greeting": "Hola", "description": "Spain - 1 week",
         "name": "Spain", "notes": "Along with Rome, the Europe trip was really memorable because of this. We went to Madrid and Barcelona, where I saw La Sagrada Familia, a huge cathedral."},
    ];

    // 4. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell flip-card";
        gridItem.tabIndex = 0;                 // keyboard accessible
        gridItem.setAttribute("role", "button");
        gridItem.setAttribute("aria-label", location.name + " - click to flip");

        var inner = document.createElement("div");
        inner.className = "flip-inner";

        // Front: flag, description, greeting
        var front = document.createElement("div");
        front.className = "flip-front";

        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag;
        img.alt = location.name + " Flag";

        var description = document.createElement("p");
        description.textContent = location.description;

        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;

        front.appendChild(img);
        front.appendChild(description);
        front.appendChild(greeting);

        // Back: your notes (read-only text)
        var back = document.createElement("div");
        back.className = "flip-back";
        back.textContent = location.notes;

        inner.appendChild(front);
        inner.appendChild(back);
        gridItem.appendChild(inner);

        // Flip on click, Enter, or Space
        gridItem.addEventListener("click", function () {
            this.classList.toggle("flipped");
        });
        gridItem.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                this.classList.toggle("flipped");
            }
        });

        container.appendChild(gridItem);
    }
</script>


### About Me

 - 🎾 I enjoy tennis and pickleball
 - 💻 I love doing CyberPatriot (cyber defense competition)
 - 📖 I read a lot of manga and novels
 - 🐻 I live in California, and have never lived outside of California
 - 📺 In my spare time, I like to just relax and binge Netflix shows (suits is awesome)

### Culture, Family, and Food

 - I am Chinese and Vietnamese but like the Chinese side a teensy bit more
 - I live in a family of four with no pets. I wish I had a cat though
 - I don't really have a religion but some of my family is buddhist
 - Favorite foods include pho, stir-fry noodles, and pretty much anything savory but not spicy
 - I believe Chipotle is the best fast casual/fast food

### Travelling
I'm grateful for all the travel experiences I've been able to go on, but most of them were when I was younger.

 - Over thanksgiving break, I went to China, and it was great seeing my other older relatives there. The culture was great and the family bonding was really fun. I took a lot of pictures there.
 - Last Summer, I went on a Europe trip to Italy and Spain. I ate a lot of paella and gelato on that trip. The best part was seeing all the landmarks.
 - Less recently, in 2023, I went to Japan during Spring Break. That was probably my favorite trip because I love the culture and community a lot in Japan, as well as the weather and views during that time.
 - I've also been lucky enough to go on a few cruises to Alaska and Hawaii, where I saw a bald eagle fly overhead and a volcano erupt.

### Gallery of Photos

{% assign gallery_images = page.gallery_images %}
<div class="ocs__grid ocs__grid--gallery">
  {% for image in gallery_images %}
  <div class="ocs__grid-cell">
    <div class="ocs__image-frame ocs__image-frame--cover ocs__image-frame--thumbnail">
      <img src="{{ site.baseurl }}/images/about/{{ image }}" alt="Image {{ forloop.index }}">
    </div>
  </div>
  {% endfor %}
</div>