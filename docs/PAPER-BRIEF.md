# Illustrated paper brief

Use this worksheet with [the design system](DESIGN-SYSTEM.md). Complete the reasoning before designing the figures. Adapt the sequence to fit the kind of paper.

## Reader and topic

- **Paper and version** — Title, date, authors, source URL and the original table or figure that matters most.
- **Question** — What can the reader already picture? What specific outcome still seems surprising?
- **Minimum background** — Which words or symbols need a first-use explanation?
- **One example** — Choose an object, sentence, decision or dataset. Record the starting values and the final outcome.
- **Learning goal** — Complete the sentence “After reading, I can explain why …”

## Illustrated reference

- Which illustrated explanation did you read for this work? Record its title, exact URL, and the diagram or section you checked. If it covers only one method, state the limit.
- Which missing operation does it reveal? Describe how your original example and redraw let the reader test it. Record the matching control label and the comparison note in `research/visual-readings.json`.
- Compare the exercise to the primary source. Preserve its distinctions and label any invented values. Keep borrowed artwork out of the guide.

## First lesson

Write a record in `beginner/<id>.json`. Read it aloud before adding any terminology to the main lesson.

- `why` asks a question a fifteen-year-old can understand before hearing the name of the method. Explain why the problem matters.
- `start` gives a familiar problem and every clue a new reader will need.
- `change` walks through one choice or calculation. Keep the same people, objects and units.
- `idea` names the concept and connects the example to what the authors did. Explain any limit that could mislead the reader.
- `visual` contains three labels in that order, each at most 23 characters. Give each one a concrete detail the reader can find in the matching paragraph.
- `question` changes one condition and ends in a question mark. The reader should be able to predict the effect without outside knowledge.
- `answer` gives a reason. Introduce no new prerequisites in the reveal.
- `finding` describes what the authors actually did and what happened. Give units, the comparison and a sense of whether a higher number helps. For a proposal or survey, state its contribution without implying a new experiment.
- `limit` names one thing the result cannot settle. Keep the imagined example separate from the reported finding.
- `evidence` points to the specific supporting step or deeper section, such as `step-12` in the Transformer guide. Check that the reader can find the result there.
- `cues` supplies one short handwritten prompt per main illustration in order. Use at most 55 characters. Ask the reader to track something visible, even with motion paused. “Compare 26.36 with the tallest bar” gives someone a place to start.

Read only this opening. Can you explain the problem, the paper’s idea, what counted as success and what remains uncertain? If any answer requires a formula or a second article, try again with an everyday decision. Check that the reader can also get back to this explanation from the evidence.

For recurring terms, [the glossary](../src/terms.json) stores the preferred name, alternative spellings separated by a vertical bar and a short explanation. Test each spelling in context. The same word can mean different things in two papers. Keep the explanation in the main text understandable even if the reader never opens the note.

Then take the reader from the example to the first animated figure in `intro`. Explain what each unfamiliar term does when you introduce it. State what the control changes, what stays fixed and how to interpret one setting. If the numbers change between illustrations, show where the new numbers came from.

## Overview diagram after the walkthrough

- Give each path a start, destination and meaning. Which arrows carry data, which transfer learned weights and which return to an earlier operation?
- Record the one-based source sheet or essay section. Write a caption identifying the simplifications. Use [the architecture specification](ARCHITECTURE.md) for the drawing.
- Map each label to the exact guide section that explains it. Trace one complete route in words, then test it on a narrow screen and by keyboard.

## Storyboard

| Moment | What the reader sees | What changes or stays fixed | What the reader should infer |
| --- | --- | --- | --- |
| The whole task | | | |
| One difficult operation | | | |
| One worked calculation or decision | | | |
| A prediction before the reveal | | | |
| The result in the original task | | | |
| Primary evidence and its limit | | | |

## Check the example

1. Write down the toy inputs, units and assumptions. Recompute the result without using the figure code. Record any rounding.
2. Change one input. Predict the result at the default, endpoints and one interesting intermediate state, such as a tie or a zero.
3. Record the paper’s exact dataset, measurement, comparator, source location and scope. Which conclusions would go beyond the evidence?
4. Write the explanation a reader gets with motion paused. Supply meaningful alternate text and a readout for each changing value.
5. Write one closing sentence that answers the opening question. Ask a new question that changes the situation. Give a reason with the answer.

## Review record

- **Catalog ID and files**
- **Worked example verified by**
- **Paper evidence verified by**
- **Reader feedback** — Where did the reader pause? What did they predict? What changed after review?
- **Browser checks** — Keyboard, phone, zoom, reduced motion, closed and expanded notes, alternate text.
- **Outstanding questions**

## Source figure inventory

Count PDF sheets from one. Include figures embedded in scans and appendices. Check that no material belongs to an adjacent publication.

| Figure and panel | Sheet | Question answered | Evidence level and units | Control and fixed quantity | What changes on screen | Limit and omitted details | Target section |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

## Deeper topic storyboard

Repeat for each topic, including topics without a published figure.

- **Claim and source** — Identify the section, page and relevant equation or result.
- **Prediction** — What can a reader predict before touching the control?
- **Scene** — Choose a stable object or axis. Mark the changing quantity with position or shape as well as color.
- **Frames** — Sketch the minimum, default, a boundary case and maximum. Record the expected readout for each.
- **Checks** — Inspect the paused default, replay, user takeover, narrow screen, dark mode, source links and the final explanation.
