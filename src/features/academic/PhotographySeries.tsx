import { Link } from "react-router-dom";
import { routes } from "../../siteMap";
import ZoomableFigure from "../../components/ui/ZoomableFigure";

import headshotFull from "../../assets/academic/26061163_Muthoni_Formal Headshot_Edited.jpeg";
import headshotThumb from "../../assets/academic/26061163_Muthoni_Formal Headshot _Thumbnail.jpg";

import aestheticFull from "../../assets/academic/26061163_Muthoni_Aesthetic Edited.jpg";
import aestheticThumb from "../../assets/academic/26061163_Muthoni_Aesthetic thumbnail.jpg";

import passionFull from "../../assets/academic/26061163_Muthoni Passion shot_Editted.jpeg";
import passionThumb from "../../assets/academic/26061163_Muthoni Passion shot_Thumbnail.jpg";

export default function PhotographySeries() {
  return (
    <>
      <section
        className="ac-wrap ac-hero"
        aria-labelledby="photography-title"
      >
        <p className="ac-eyebrow">
          Blog 03 / Photography / Academic project
        </p>

        <h1 id="photography-title">
          Photography <em>Series.</em>
        </h1>

        <p className="ac-subtitle">
          Identity, aesthetics, travel and movement
        </p>

        <ul className="ac-author" aria-label="Author and course">
          <li>Grace Muthoni Kamau</li>
          <li>CS6041 · Interactive Media Project / Workshop 1</li>
          <li>University of Limerick · 2026/2027</li>
        </ul>
      </section>

      <div className="ac-wrap ac-story">
        <aside className="ac-account">
          <p className="ac-eyebrow">Photography Series</p>
          <p>
            Three photographs exploring professional identity,
            everyday aesthetics and my passion for travel
            and movement.
          </p>
          <p>
            Select any photograph to view the full-sized
            edited version.
          </p>
        </aside>

        <div className="ac-prose">
          <section aria-labelledby="headshot-title">
            <h2 id="headshot-title">Business Headshot</h2>

            <ZoomableFigure
              src={headshotThumb}
              fullSrc={headshotFull}
              alt="Professional portrait wearing white glasses and a blue pinstriped blazer."
              width={800}
              height={1006}
              caption="Figure 1. Business headshot."
              note="Click image to view full size."
            />

            <p>
              For my business headshot, I chose a contemporary
              professional portrait rather than a traditional
              passport style image. My target audience is
              recruiters, clients and collaborators in UX,
              service and product design, so I wanted the
              photograph to communicate professionalism while
              still reflecting my personality. The blazer
              communicates professionalism, while my white
              glasses, red hair and use of colour reflect my
              more expressive style. The relaxed seated pose
              and smile were deliberate because I wanted to
              appear confident, approachable and open to
              collaboration.
            </p>

            <p>
              The photograph was captured on an iPhone 17 Pro
              Max using the Main Camera. The recorded settings
              were f/1.78, 1/150 sec and ISO 64, with +0.7 EV
              exposure compensation. The Main Camera has a wide
              f/1.78 aperture, which allows substantial light
              to reach the sensor. The 1/150 sec shutter speed
              was appropriate for a posed portrait and helped
              minimise movement blur, while the low ISO 64
              helped preserve image quality with minimal
              visible noise. The photograph was taken in good
              natural light, which contributed to the clean
              exposure. In editing, I reframed the photograph
              to remove unnecessary negative space and make
              the portrait more suitable for a professional
              profile image. I reduced the strong highlights,
              slightly reduced distracting colour saturation
              and added slight contrast and sharpening.
              I kept the adjustments restrained because the
              original image was already satisfactory and
              I wanted my facial features to remain natural.
            </p>
          </section>

          <section aria-labelledby="aesthetic-title">
            <h2 id="aesthetic-title">Aesthetic Shot</h2>

            <ZoomableFigure
              src={aestheticThumb}
              fullSrc={aestheticFull}
              alt="Golden morning light illuminating Limerick city and reflecting on the River Shannon."
              width={1100}
              height={1955}
              caption="Figure 2. Morning light over the River Shannon."
              note="Click image to view full size."
            />

            <p>
              My original intention was to photograph the
              Cliffs of Moher. I was travelling there that
              weekend and had already imagined the dramatic
              landscape becoming my aesthetic image. However,
              while passing by the Limerick Strand Hotel,
              I stepped into the lift and unexpectedly
              noticed this view through the glass. I had not
              planned the photograph or been looking for a
              subject, but the light made me stop.
            </p>

            <p>
              What caught my attention was how an ordinary
              city scene had temporarily changed. The roads,
              cars and buildings were still there, but the
              warm morning light gave them a different
              character. The golden sky, clouds and their
              reflection on the River Shannon created a
              contrast with the structured urban environment
              below. I was drawn to the balance between
              movement and stillness of the roads and cars
              suggest everyday activity, while the river
              and sky feel much calmer.
            </p>

            <p>
              The photograph was captured on an iPhone 17 Pro
              Max using the 24 mm Main Camera. The recorded
              settings were f/1.78, 1/632 sec and ISO 80,
              with +0.7 EV exposure compensation. The f/1.78
              aperture allowed substantial light to reach
              the sensor, while the fast 1/632 sec shutter
              speed helped keep the handheld image sharp.
              The low ISO 80 helped preserve detail with
              minimal visible noise. The natural morning
              light was especially important because the
              low sun created the warm tones and highlights
              that first attracted me to the scene.
            </p>

            <p>
              In editing, I made small adjustments to warmth,
              brightness, contrast and colour so that the
              cloud texture and reflections in the river
              were easier to see. I kept the changes
              restrained because I wanted the final
              photograph to remain believable rather than
              look heavily processed.
            </p>

            <p>
              In the end, I chose this photograph over the
              images I had intentionally travelled to take
              at the Cliffs of Moher. It reminded me that
              an aesthetically pleasing photograph does
              not always need to be planned; sometimes
              it begins by simply paying attention.
            </p>
          </section>

          <section aria-labelledby="passion-title">
            <h2 id="passion-title">
              Passion in Life – Travel and Movement
            </h2>

            <ZoomableFigure
              src={passionThumb}
              fullSrc={passionFull}
              alt="An open suitcase surrounded by trainers, a passport, a book, headphones, a fitness watch and travel essentials."
              width={1200}
              height={1306}
              caption="Figure 3. Travel and movement."
              note="Click image to view full size."
            />

            <p>
              Travel is one of my biggest passions, and my
              long term goal is to visit every country in
              the world. I am currently on country 31,
              and each journey still feels like a privilege.
              Travelling with a passport that often requires
              visas and extra planning has made me value
              every opportunity to cross a border and
              I never take that for granted.
            </p>

            <p>
              I chose an open suitcase because it represents
              the beginning of every journey. The passport
              and map communicate travel immediately,
              while the trainers, water bottle and fitness
              watch represent movement. I walk 5 km every
              day, and walking is also one of my favourite
              ways to experience a new place because I
              notice more when I move through a city or
              landscape on foot. I included my book because,
              together with my trainers, it is one of my
              most reliable travel companions; one keeps
              me moving, while the other keeps me company
              when I slow down.
            </p>

            <p>
              I photographed the arrangement from above so
              that each object could be recognised easily
              and the story could be understood from the
              image alone. I used natural light and kept
              the arrangement a little imperfect because
              I wanted it to feel like a real moment of
              packing, not something overly staged.
              The slight angle gives it a sense of movement
              too, which felt right for an image about travel.
            </p>

            <p>
              The photograph was captured on an iPhone 17
              Pro Max using the Main Camera. The recorded
              settings were f/1.78, 1/60 sec and ISO 250,
              with 0 EV exposure compensation. The f/1.78
              aperture allowed substantial light to reach
              the sensor, while the 1/60 sec shutter speed
              was suitable for a completely static subject.
              Because the photograph was taken indoors,
              the recorded ISO was higher than in my
              brighter outdoor photograph, helping the
              camera maintain a usable exposure in the
              lower light.
            </p>

            <p>
              For the edited version, I reframed the
              photograph slightly to reduce unnecessary
              carpet around the arrangement and give the
              suitcase greater visual emphasis. I made
              small adjustments to exposure, contrast and
              colour so that detail remained visible in
              both the dark suitcase and the lighter shoes
              and bottle. I kept the editing restrained
              because I wanted it to look like genuine
              packing rather than a highly processed
              product photograph.
            </p>
          </section>
        </div>
      </div>

      <section className="ac-wrap ac-next ac-next--ruled">
        <div>
          <p className="ac-eyebrow">Academic and Creative Projects</p>
          <h2>
            Explore more of <em>my creative work.</em>
          </h2>
        </div>

        <Link to={routes.academic} className="ac-pill ac-pill--dark">
          Back to academic projects
          <span aria-hidden="true"> &#8599;</span>
        </Link>
      </section>
    </>
  );
}
