(() => {
  "use strict";
  const by = id => document.getElementById(id);
  const story = JSON.parse(by("story").textContent);
  const plates = JSON.parse(by("plates").textContent);
  const heading = by("heading"), body = by("body"), plate = by("plate");
  const choices = by("choices"), back = by("return");
  let active = story.start;
  function show(key, moveFocus) {
    const scene = story.scenes[key];
    if (!scene || !Object.hasOwn(story.scenes,key)) return;
    active = key;
    const ended = scene.choices.length === 0;
    by("chapter").textContent = ended ? "The reply" : "The choice";
    heading.textContent = scene.heading;
    body.replaceChildren(...scene.body.map(text => {
      const p = document.createElement("p"); p.textContent = text; return p;
    }));
    plate.src = plates[scene.art]; plate.alt = scene.alt;
    const buttons = scene.choices.map(choice => {
      const button = document.createElement("button");
      button.type = "button"; button.textContent = choice.label;
      button.addEventListener("click", () => {
        if (active === key && button.parentNode === choices) show(choice.to, true);
      });
      return button;
    });
    choices.replaceChildren(...buttons);
    by("choicePrompt").hidden = ended;
    choices.hidden = ended;
    by("end").hidden = !ended;
    back.hidden = !ended;
    if (moveFocus) heading.focus();
  }
  back.addEventListener("click", () => {
    if (active !== story.start) show(story.start, true);
  });
  show(story.start, false);
})();
