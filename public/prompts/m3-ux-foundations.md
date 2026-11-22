# Material Design 3 — Foundations

*The complete content of every guide under m3.material.io/foundations — all 28 sections of the site and every sub-tab — compiled into one self-contained document. No images, no media, no external files: every figure survives only as its description.*

**Contents**

1. [Foundations overview](#foundations-overview)
2. [Accessibility: Overview](#accessibility-overview)
3. [Accessibility: Designing](#accessibility-designing)
4. [Accessibility: Writing and text](#accessibility-writing-and-text)
5. [Building for all](#building-for-all)
6. [Content design: Overview](#content-design-overview)
7. [Content design: Alt text](#content-design-alt-text)
8. [Content design: Global writing](#content-design-global-writing)
9. [Content design: Notifications](#content-design-notifications)
10. [Content design: Style guide](#content-design-style-guide)
11. [Customizing Material](#customizing-material)
12. [Desktop](#desktop)
13. [Watches](#watches)
14. [XR: Design](#xr-design)
15. [XR: Components](#xr-components)
16. [Design tokens](#design-tokens)
17. [Interaction: Gestures](#interaction-gestures)
18. [Interaction: Inputs](#interaction-inputs)
19. [Interaction: Selection](#interaction-selection)
20. [Interaction states](#interaction-states)
21. [Layout: Overview](#layout-overview)
22. [Layout: Scaffold](#layout-scaffold)
23. [Layout: Grids & spacing](#layout-grids-spacing)
24. [Layout: Breakpoints](#layout-breakpoints)
25. [Layout: Bidirectionality & RTL](#layout-bidirectionality-rtl)
26. [Layout: Canonical examples](#layout-canonical-examples)
27. [Usability](#usability)
28. [Material A-Z](#material-a-z)

---

<a id="foundations-overview"></a>

# 1. Foundations overview

*Foundations inform the basis of any great user interface, from accessibility standards to essential patterns for layout and interaction.*

> *Figure: Accessible design enables users with diverse abilities to navigate, understand, and enjoy a UI.*

> *Figure: UX writing and information design make UIs easy to use.*

> *Figure: M3 makes brand expression in an interface simpler and more beautiful than ever before.*

> *Figure: Tokens store style values like colors and fonts so the same values can be used across designs, code, tools, and platforms.*

> *Figure: States are visual indicators used to communicate the status of a component or interactive element.*

> *Figure: Layout is the visual arrangement of elements on the screen.*

> *Figure: Get to know the key terms and concepts behind Material, from A to Z.*

> *Figure: Building for everyone with everyone*

---

<a id="accessibility-overview"></a>

# 2. Accessibility: Overview

*Accessible design enables users with diverse abilities to navigate, understand, and enjoy a UI*

<a id="accessibility-overview--principles"></a>

## Principles

### Accessibility & Material Design

**Accessibility by default** is a core design value for Material. Material's accessibility requirements and goals are documented across component pages and guidelines. Understanding your product’s accessibility can enhance usability for all users, including those with low vision, blindness, hearing impairments, cognitive impairments, motor impairments, or situational disabilities (such as a broken arm).

Accessibility standards are built into Material components, providing a foundation for inclusive product design. Anticipating a wide range of human experiences and disabilities prevents costly redesigns, reduces tech and design debt, and conserves resources upfront.

### Principles for accessible design

The following principles for accessible design are approaches that can help **anticipate, include, and respond to the needs of individuals**. They're considerations for design, development, collaboration, and co-creation that encourage inclusive and equitable outcomes.

#### Honor individuals

Universal default experiences rarely meet everyone’s needs. Introducing customizable features in a default experience allows room for individual adaptation. Honoring the shifting needs of any person can mean giving more freedom to choose things for themselves.

Because a person's experience throughout their day, or year, or life can continue to change, it helps to support varying preferences and choices that allow individuals to address how their changing conditions, individual knowledge, and varying needs are met.

> *Figure: silhouette of person's head made out of colorful liquid*

#### Learn before, not after

Before defining solutions, invest time in understanding the needs of users with a wide range of abilities and life experiences. Formal and informal research can open new ways of thinking, reduce biases, and encourage creative ways to make access available, especially to those who fall outside prevailing norms.

Accessible design processes anticipate as many potential product or experience outcomes as possible upfront. When user problems do arise, exploring the unanticipated outcomes can become a research foundation for learning, adapting, and recovering thoughtfully.

> *Figure: cube floating above a circular hole*

#### Requirements as a starting point

The minimum requirements established by [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) support specific human needs. However, these requirements can produce creative solutions with broad benefits.

History has shown that features originating from responses to specific access needs (dark mode, text-to-speech, speech-to-text) are a result of creative problem-solving within specified constraints. Seeing the requirements as opportunities, rather than constraints, has been shown to lead to solutions that ultimately serve many.

> *Figure: foam-like material sculpted into a puzzle piece resembling a standing human*

<a id="accessibility-overview--assistive-technology"></a>

## Assistive technology

### Assistive technology

Assistive technology helps increase, maintain, or improve the functional capabilities of individuals with disabilities. People can live more independently by engaging with technology through devices like keyboards, screen readers, and braille displays, as well as tracking input, magnifiers, and voice input.

> *Figure: Examples of icons with target sizes indicated beyond the actual size of the icon*
> *Caption: Icons are one example of interactive elements that require an understanding of different input methods and user needs. In this example the target area of the icon is identified to show how the expanded icon perimeter makes interacting with an action more accessible.*

#### Common forms of assistive technologies

##### **Keyboard**

Hardware or software directional controllers such as keyboards, a D-pad, or trackball allow users to jump from selection to selection in a linear fashion.

##### **Screen readers**

A screen reader is a software program that uses either a braille display or reads text aloud, such as Google’s screen reader, TalkBack. People with vision impairments, experiencing difficulty reading, or who temporarily can’t read might use a screen reader. Screen readers verbalize visible content and read it aloud. Paragraph and button text, as well as hidden content like alternative text for icons and headings, are identified by the program. Content can be labeled to optimize the experience for those who use screen readers or experience a text-only version of your UI.

##### **Switch input**

Switches scan the items on your screen, highlighting each item in turn, until you make a selection. Switch Access lets you interact with your Android device using one or more switches instead of the touchscreen.

---

<a id="accessibility-designing"></a>

# 3. Accessibility: Designing

*Implement intuitive, accessible layouts, considering structure, color, and flow*

<a id="accessibility-designing--overview"></a>

## Overview

Designing and implementing accessible product experiences involve a range of considerations. The framework Material uses draws on WCAG standards and industry best practices.

The three stages described in these tabs help **translate a visual UI into a text-based, linear user experience that maps to code**. Color and contrast also support accessible navigation.

### Accessibility markup

Accessibility markup is an integral part of creating documentation for design specs.

> *Figure: Diagram of switches showing the Tab key changing the focus to the second switch and Space/Enter corresponding to changing the state of the switch.*
> *Caption: > 1. Switch in the on state with visible focus > 2. Switch in the off state with visible focus*

### Implementing accessibility

By using standard platform controls and semantic HTML (on the web), apps automatically contain the markup and code needed to work well with a platform’s assistive technology. Meeting each platform's accessibility standards and supporting its assistive technology (including shortcuts and structure) gives users an efficient experience.

> *Figure: A dialog in a UI screen requesting user confirmation to discard calendar event*
> *Caption: Use native elements, such as the standard platform dialog*

> *Figure: A banner requesting user confirmation to discard a calendar event*
> *Caption: Be wary of using non-standard elements, such as a non-standard platform dialog to perform a standard dialog task. It requires extra testing to work well with assistive technology.*

<a id="accessibility-designing--color-contrast"></a>

## Color contrast

### Color & contrast

Color and contrast can be used to help users see and interpret your app’s content, interact with the right elements, and understand actions.

Color can help communicate mood, tone, and critical information. Primary, secondary, and accent colors can be selected to support usability. Sufficient color contrast between elements can help users with low vision see and use your app.

> *Figure: two colors applied to button container and UI surface with contrast that passes 3:1 minimum*

#### Contrast ratios

Color contrast is important for users to distinguish various text and non-text elements. Higher contrast makes the imagery easier to see, while low-contrast images may be difficult for some users to differentiate in bright or low light conditions, such as on a very sunny day or at night.

Contrast ratios represent how different one color is from another color, commonly written as 1:1 or 21:1. The greater the difference is between the two numbers in the ratio, the greater the difference in relative luminance between the colors. The contrast ratio between a color and its background ranges from 1-21 based on its luminance (the intensity of light emitted) according to the World Wide Web Consortium (W3C).

**The W3C recommends the following contrasts for body text and image text**

| Text type | Color contrast ratio |
| --- | --- |
| Large text (at 14 pt bold/18 pt regular and up) and graphics | At least 3:1 against the background |
| Small text | At least 4.5:1 against the background |

Disabled states do not need to meet contrast requirements.

#### Clustering elements

Some non-text elements, such as button containers, should meet a contrast ratio of 3:1 between their container color and the color of their background. Consider the following patterns for combining elements and tones, which are grounded in Material's research into contrast and functional changes when elements are combined.

[Learn more about color contrast for accessibility](https://m3.material.io/styles/color/system#e1e92a3b-8702-46b6-8132-58321aa600bd)

Elements that are clustered with others, such as a group of buttons, require the user to distinguish each one from the group.

These elements benefit from 3:1 contrast between themselves and the background.

> *Figure: Two colors applied to button container and UI surface with contrast that fails 3:1 minimum.*
> *Caption: The contrast of the button container color against the background color is less than Material's required contrast of 3:1*

> *Figure: Two colors applied to button container and UI surface with contrast that passes 3:1 minimum.*
> *Caption: The container color exceeds Material's required minimum contrast of 3:1 against background color*

Elements that stand on their own and apart from other elements on the screen, such as a FAB, are already distinguishable to users because of their prominence. These elements don’t benefit from 3:1 contrast between themselves and the background.

> *Figure: Two colors applied to the FAB container and UI surface that fail the minimum contrast of 3:1.*
> *Caption: Standalone components, such as FABs, don’t need to meet Material's minimum contrast of 3:1 between the container and background colors because of their prominence*

When placing components together in a cluster, use components or types of components that each achieve at least 3:1 contrast between themselves and the background.

> *Figure: A cluster of three buttons with the same container color that fails the minimum contrast of 3:1 with the UI surface.*
> *Caption: Each button's container color has less than Material's required minimum contrast of 3:1 against the UI background, leading to poor contrast support for users with low vision*

> *Figure: A cluster of three buttons with the same container color that passes the minimum contrast of 3:1 with the UI surface.*
> *Caption: Each button's container color has contrast of at least 3:1 against the UI background, leading to better contrast support for users with low vision*

<a id="accessibility-designing--structure"></a>

## Structure

### Hierarchy

When navigation is easy, users understand where they are in your app and what’s important. To emphasize which information is important, multiple visual and textual cues like color, shape, text, and motion add clarity.

#### Types of feedback

Visual feedback (such as labels, colors, and icons) and touch feedback show users what is available in the UI.

#### Navigation

Navigation can have clear task flows with minimal steps, easy-to-locate controls and clear labeling. Focus control, or the ability to control keyboard and reading focus, can be implemented for frequently used tasks.

Every added button, image, and line of text increases the complexity of a UI. **Y****ou can simplify how your UI is understood by using:**

- Clearly visible elements
- Sufficient contrast and size
- A clear hierarchy of importance
- Key information that is discernable at a glance

#### Levels of importance

**To convey an item’s relative level of importance:**

- Place important actions at the top or bottom of the screen (reachable with shortcuts)
- Place related items of a similar hierarchy next to each other

#### Visual hierarchy

To enable the screen reader to read out content in the intended order, it’s important for designers to collaborate with developers – both for writing out the HTML in the correct order, and understanding how screen readers will interpret designs.

While CSS determines the layout and appearance of a page, screen readers rely on the top-down structure of HTML on any platform (mobile or web). This structure creates a map for the screen reader to follow when reading the content.

> *Figure: Example of a mobile app using 4 content cards in a 2 by 2 grid. They reading order is top left, to top right, then bottom left, then bottom right.*
> *Caption: An example of how content hierarchy in a screen can be identified in a logical reading order to optimize for the ways assistive tech, such as screen readers, may interpret information*

### Web landmarks and headings

**Define content and UI layout to improve navigation and comprehension.**

Assistive technologies (AT) rely on clear, delineated structures to process page information, navigating primarily through the use of headings and landmarks. Many assistive technologies, such as screen readers, translate a design into a linear experience, which means that many users interact with content in hierarchical, predetermined order. Therefore, thinking through structural decisions in advance can improve the accessibility of a product.

**For web only**: Landmarks and headings help assistive-technology users orient themselves to a web page and allow for easy navigation and traversal across large sections of a document or page.

By **classifying and labeling sections of a page**, structural information that is conveyed visually through layout design can also be represented in code.

> *Figure: Diagram of a website, showing different regions and their associated landmarks and headings.*
> *Caption: Example of a page diagram mapping the areas for a UI in order to consider the relative landmarks and headings*

#### Identifying landmarks and headings

##### **1. Define landmarks**

Landmarks are large blocks of content that establish the high-level structure of your layout. They're a set of Accessible Rich Internet Applications (ARIA) roles that provide easy access to, and important meaning for, common content areas of a web page.

There are eight landmark roles: **navigation, search, main, banner, complementary, contentinfo, region, and form**.

The eight landmark roles in the W3C ARIA guidelines include:

1. **Navigation**
: Contains lists of navigation links (there can be multiple, in which case you should differentiate in label)
2. **Search**
: A search field
3. **Main**
: The main content area as defined by UX. There should be only one.
4. **Banner**
: Typically the header; content repeated from page to page, often contains navigation and toolbars. There should be only one.
5. **Complementary**
: A sidebar or aside to main content that can stand alone without the main content
6. **Contentinfo**
: Typically the footer; contains information describing the site and its content (for example,  copyright). There should be only one.
7. **Region**
: Content regions are important content blocks. They can be nested inside the “main” landmark. Regions should be labeled with names that make the purpose of that region clear.
8. **Form**
: Takes and stores user info.

##### **Add accessibility labels**

Add **clear and specific labels** to any landmark roles that appear multiple times (regions or navigation typically). This will help users differentiate information.

Labels should be added to **all regions**, as well as any landmark where a label will enhance meaning. For example, explaining the contents or purpose of a sidebar.

**Don't repeat the landmark role within a label**.

> *Figure: Diagram labeling two regions with a navigation role with the labels primary and pagination*
> *Caption: This layout has two areas assigned the navigation role. Each landmark should get a unique label to help users tell the difference between elements.*

##### **2. Define headings**

Assistive technology users often navigate web pages with the help of headings. They create a clear hierarchy to help users navigate and take action.

- Identify headings based on content hierarchy, rather than visual styling
- Headings should not skip a level, for example, don't go from H2 to H4 without using an H3
- Map content on your pages to headings (H1–H6) in sequential order based on the hierarchy of your content
- A single H1 for the page title is recommended

> *Figure: Diagram labeling different headings*
> *Caption: Example of headings marked up in code*

##### **Consider hierarchy in addition to style**

**Ensure that headings correspond with meaningful titles**. If they don't, consider changing the titles in the UI to benefit the experience of all users or adding a label for assistive tech.

Heading levels are informed by the layout's information architecture—the structural hierarchy that’s applied to a set of items. The page’s visual styling does not need to match the heading levels in terms of prominence and visual hierarchy.

### Target sizes

Material Design’s target guidelines can help users who aren’t able to see the screen, or who have difficulty with small touch targets, to tap elements in your app.

> *Figure: Target guidelines on buttons for easy accessibility.*

#### Touch and pointer target sizes

Touch targets are the parts of the screen that respond to user input, extending beyond the visual bounds of an element. For example, an icon may appear to be 24 x 24dp, but the padding surrounding it comprises the full 48 x 48dp touch target.

For most platforms, consider making touch targets at least 48 x 48dp. A touch target this size results in a physical size of about 9mm, regardless of screen size. The recommended target size for touchscreen elements is 7-10mm. It may be appropriate to use larger touch targets to accommodate a larger spectrum of users.

Note: iOS recommends 44 x 44dp targets.

> *Figure: A row of four 24dp icons and one 40dp icon*
> *Caption: Icons: 24dp Star icon: 40dp Touch target on both: 48dp*

#### Pointer targets

Pointer targets are similar to touch targets, but are implemented by motion-tracking pointer devices such as a mouse or a stylus.

Consider making pointer targets minimums 44 x 44dp.

> *Figure: A row of four icon buttons in the bottom app bar.*
> *Caption: Recommended target size for pointers: 44dp*

#### Target spacing

In most cases, targets separated by 8dp of space or more promote balanced information density and usability.

> *Figure: Three icons in a row with 48dp touch target size and three icons in a row with 8dp padding between icons.*
> *Caption: Two groups of icons showing their overall spacing and the spacing between each other Touch target size: 48dp Padding: 8dp*

<a id="accessibility-designing--flow"></a>

## Flow

### Focus order & key traversal

People should be able to navigate and interact with your app without the use of a traditional mouse or touch screen. To support navigation by keyboard, screen reader, or other assistive technology, goals should be achievable by using **tab**, **arrow**, **and other common navigation keys**.

Simplify your flows by:

- strategically ordering tab stops
- reducing overall page complexity

#### Use defaults

Avoid adding more work for yourself by using **predefined tab ordering,** unless a user journey needs special tailoring. The **default order follows the DOM** (the order of content as it's written in the source code) and **generally flows from left to right**; **top to bottom**. Keyboard navigation (key traversal) may be pre-defined within common components. Use the defaults unless you have a UX pattern or custom component that breaks from the default pattern.

#### Determining user flows

##### **1. Group product use cases**

Group product use cases into primary and secondary user journeys. The priority of your use cases should influence the decisions you make about the priority of user flows.

##### **2. Define initial focus and component-level focus**

Focus refers to which control is currently the active target of user interactions, such as mouse clicks or keyboard taps. Generally, the **tab** key moves focus between interactive elements.

Define the **initial focus** when a user loads a screen, as well as initial focus for components with multiple interactive elements, like a complex card or a dialog.

> *Figure: A Google home screen showing the initial focus on the search bar.*
> *Caption: In the case of the Google homepage, even though there are links and buttons above and surrounding the search field on the page, it makes sense to put the user's initial focus on the element that supports the most common user goal*

Focus is particularly important when an element is activated by the user or the user changes context.

For example, when a dialog is triggered, check for the following:

- Focus is set to the dialog component, likely to a specific interactive element within the dialog such as a text input field or edit button
- When the user closes or cancels the dialog, focus returns to the interactive element that initiated the action

> *Figure: Diagram showing changing points of focus as a user opens and closes a calendar card.*
> *Caption: 1. Define initial focus and component-level focus*

##### **3. Define any atypical key traversal through the page and components**

Users should be able to complete the primary and secondary user journeys using tab, arrow keys, and other keyboard shortcuts.

> *Figure: Card with three interactive elements in the top right corner.*
> *Caption: Navigating the interactive elements on a card via tab*

**Tab** typically moves focus between interactive elements and is often used as primary navigation. **Tab +** **Shift** reverses direction.

**Arrow keys** are typically used to navigate within components (for example, moving between cells in a form or traversing items in a menu.)

**Enter** activates a link or button, or sends a form when a form item has focus.

> *Figure: Diagram showing a group of three sub-elements, with navigation within the group assigned to arrow keys.*
> *Caption: In the case of unique layouts and use cases, it can help to group a collection of interactive elements as one tab stop, and use arrow keys to traverse sub-elements 1. Using Tab navigation to focus group 2. Using arrrow key to traverse sub-elements*

### Keyboard shortcuts

Keyboard shortcuts help users access menus and app functions without using a mouse on desktop apps and websites.

#### Requirements

These requirements are important for helping speech users avoid activating multiple shortcuts at once and for keyboard-only users to minimize unwanted actions.

- Keyboard shortcuts should use a combination of two or more keys by default.
- Include a tutorial, list, or help center page of all custom keyboard shortcuts in your product. For example, Cmd+Z (Ctrl+Z) to undo deleting an event in Google Calendar.
- If a keyboard shortcut is activated with a single key, provide users with a way to take at least one of these actions:
  - **(Most preferred)**
Remap the shortcut to include one or more non-printable keyboard keys.
  - **(Preferred)** Activate the shortcut only when a relevant component is focused.
  - **(Not preferred, only use as a temporary solution)** Turn off the keyboard shortcut.

<a id="accessibility-designing--elements"></a>

## Elements

### Labeling elements

Elements can be defined and labeled to enhance understanding of their function and reduce confusion for those navigating with assistive technology. Add accessibility labels to define roles and indicate decorative elements.

#### Visual elements that need labels

- Interactive icons or buttons with no visible text or not enough context in the text (for example, an edit button with a pencil icon)
- Interactive images
- Visual cues (including progress bars and error handling)
- Meaningful icons (such as status icons)
- Meaningful images (for example, diagrams, substantive photos, and illustrations)

#### Text elements need labels to add additional context

- Generic links (for example, "Learn more")
- Buttons with generic text (for example, "Save" when there are multiple such buttons on a page)

#### Elements that do not need labels

- Non-interactive UI text, as this will be automatically read by the screen reader
- Buttons with sufficient text (for example, "Download image")

#### Do not include the element name in labels

Do not use an element role (for example, button or menu) in your label. This identifier is automatically added when the element is assigned its proper role, typically by a developer.

#### Label language style

This article uses the general term accessibility label to refer to several different types, including ARIA labels and alt tags. When accessibility labels are implemented in code, they'll be translated to the appropriate type for the intended platform. Additionally, the term **role** is used to cover both general component control types and ARIA roles for web apps. [Learn more about writing alt text](#content-design-alt-text)

#### How to add labels

##### **1. Label elements**

[Accessibility labels](#content-design-alt-text) assist users who cannot rely on a product's visual interface. Thoughtful labels help make the text-based experience as usable as the visual experience. Labels should concisely describe an element's content, purpose and behavior.

> *Figure: Diagram showing the labels and roles assigned to on-screen icon buttons.*
> *Caption: Example: The accessibility labels for these icons describe their purpose—NOT what the icon looks like (for example, "magnifying glass")*

##### **2. Add labels for meaningful images and interactive elements**

Add labels to visuals that convey meaning or enhance content.

**Labels should be concise, descriptive, and convey the content and context of the image.**

This applies to infographics and other instructive images found in support docs.

> *Figure: A microphone icon with the accessibility label "Voice Search."*
> *Caption: The label “voice search” describes the user task (search) paired with the input method (voice)*

> *Figure: A microphone icon with the accessibility label "Microphone."*
> *Caption: Don't include the element type (button, menu, etc.) in your label. This will automatically be added by assigning the element the proper role.*

##### **Hiding images**

Decorative icons and images that don't enhance the experience for a visually-impaired user should be annotated as decorative in order to hide them in code.

> *Figure: Group of icons in a menu collectively described by the accessibility label N/A Hide Images.*
> *Caption: Mark decorative visual elements to "hide"*

##### **3. Assign a role to interactive elements**

ARIA roles apply to web apps and specify how to increase the accessibility of web pages on top of HTML.

- For web, assign ARIA roles for all interactive elements
- For non-web, assign roles based on your design system components (button, slider, menu, etc.)

Assign ARIA roles (web) or component type (mobile) to communicate desired interaction patterns into engineering action. Note that some visual elements may look the same, but are intended to behave differently.

Defining an interactive element's category by assigning it a role helps users of assistive technology establish expectations for how to interact with that element and anticipate what is likely to happen upon interaction.

> *Figure: Element with the label "Got it button" and the role "Button."*
> *Caption: Don't include the control type in the label. Screen readers automatically add the control, so you’d be having it repeat (for example, “Got it button button”).*

---

<a id="accessibility-writing-and-text"></a>

# 4. Accessibility: Writing and text

*Ensure text is helpful, clear, and resilient to change*

<a id="accessibility-writing-and-text--best-practices"></a>

## Best practices

### Accessibility text

Accessibility text refers to text that is used by screen reader accessibility software, such as Google’s TalkBack on Android, Apple’s VoiceOver on iOS, and Freedom Scientific’s JAWS on desktop. Screen readers read aloud the on-screen text and elements (such as buttons), including both visible and nonvisible alternative text.

#### Adjacent text

To make an image more accessible, the text in and around images should consider presenting key information about the image.

> *Figure: Stacked card with image, caption, and adjacent text identified.*
> *Caption: 1. Image 2. Caption 3. Adjacent text*

#### Captions

Captions are the text that appear below an image. They explain contextual information about the image to help the reader understand how it relates to the content. Both sighted and screen reader users rely on captions for descriptions of images.

> *Figure: Stacked card with image, alt text as caption, and adjacent text identified.*
> *Caption: Use captions to help readers understand how the image relates to the content*

#### Embedded text in images

Screen readers are unable to read text that is embedded in imagery. If there is essential information embedded as text in the image, include the essential information in the [alt text](#content-design-alt-text).

> *Figure: Stacked card with image, caption overlayed on image, and adjacent text.*
> *Caption: Take caution when embedding essential information anywhere a screenreader can't access, like text inside an image*

#### Alternative text (Alt text)

Alt text helps translate a visual UI into a text-based UI. Alt text is a short label (up to 125 characters) in the code that describes an image for users who are unable to see them. Since alt text is only for images, there is no need to add “image of” or “picture of” to the alt text. A screen reader will read the alt text aloud in place of the image.

Alt text is valuable for sighted users, as well, because alt text appears if an image fails to load. Include targeted keywords to help inform the user about the image. Keywords can also improve search engine optimization (SEO).

[Learn more about writing alt text](#content-design-alt-text)

> *Figure: A DJ standing in front of music equipment with alt text underneath describing image.*
> *Caption: Use alt text to convey what the image is showing in an informative, short phrase. Alt text example: A DJ performs a set under lights and lasers*

### Text color

#### Essential and non-essential elements

Informative images have essential and non-essential elements. Essential information should have a 3:1 minimum color contrast for large text and 4.5:1 for small text.

> *Figure: SIM card installation with essential and non-essential elements.*
> *Caption: The illustration contains both essential and non-essential information: 1. Essential: The text meets all contrast ratios and size requirements 2. Essential: An illustrative visual representation of the instructions that follows color contrast guidelines 3. Non-essential: The decorative elements create background and personality for the illustration. They do not relay information and do not have to meet Material's contrast requirements.*

<a id="accessibility-writing-and-text--text-truncation"></a>

## Text truncation

### Text truncation

Information should always be available to readers, even if text is truncated or wrapped.

#### Background

Increased size of text, increased spacing between text, and translation into longer languages shouldn’t result in losing content. This requires designing for text truncation and creating designs flexible enough to accommodate any viewport size or increase in zoom. Some common methods of designing for larger text include text wrapping, increased height or width of components, and truncation with ellipses and hover or link.

#### Requirements

Content, understandability, and functionality must not be lost when users modify their type settings. There may be exceptions to these requirements for non-Latin alphabet languages.

#### Text wrapping

- “Wrapped” text extends from one line to another, increasing the height of the text container
- Text should be wrapped when it’s critical, to ensure understandability, or when there’s space in the component

> *Figure: Body copy text wrapped inside a dialogue with an option to expand content.*
> *Caption: Wrap text, and if it still doesn’t fit, provide a way for users to see more*

> *Figure: Body copy text wrapped inside a dialogue, cut off at the bottom, without an option to expand.*
> *Caption: Don’t cut off text without providing a way for users to view it*

#### Height and width of components

- Some components can extend vertically or horizontally for more text

> *Figure: Layout of UI- cards of different sizes organized in a stacked grid.*
> *Caption: Use flexible component containers that change size to fit their content*

> *Figure: A stretched UI card with a small headline and a large photograph.*
> *Caption: Avoid setting text size limits that don’t fit the space in a component. Use all space available.*

#### Ellipses with hover or link

- Truncated text can be replaced with an ellipsis if the text is available through a tooltip or link
- Links can be used when they’re contained in the text that’s truncated, and when the link displays what's been truncated
- If there's an ellipsis, but no way to show the truncated text, it is not accessible
- Note that this option can add difficulty for some people

> *Video: A calendar with a cursor hovering over a day of the week displays a tooltip that reads “Tuesday.”*
> *Caption: Use links to reveal truncated text when space is limited, such as the ability to click a linked card to see an expanded view of its text*

> *Figure: On a multiple selection list, the marked checkbox’s label is truncated by an ellipsis.*
> *Caption: Don’t truncate content without providing users another way to see it*

<a id="accessibility-writing-and-text--text-resizing"></a>

## Text resizing

### Text resizing

#### Background

People with low vision or those who prefer large text must be able to scale up the size of text in a UI. This adjustment is often performed through a device OS setting or in-app option.

UIs should support a minimum text increase of 200%.

Most components behave the same when text is resized:

- Text and line height scale up proportionally, multiplied by scale value
- Padding remains constant at 1x the default size
- Spacing between elements in a component remain constant at 1x the default size

> *Figure: Padding is the same on the top and bottom edges of the buttons.*
> *Caption: Button text displayed at 1x, 1.3x, and 2x scales. All have top and bottom padding of 8dp.*

> *Figure: Button text displayed at 1x, 1.3x, and 2x scales. All have left and right padding of 24dp.*
> *Caption: Left and right padding remains constant at 24dp as the text size increases.*

When text resizing isn't controlled by the device OS, offer multipliers such as 1.5x or 2x to allow users to increase the text size. Using multipliers to scale text can result in values with decimals, but this approach is more feasible for implementation.

To calculate a font's size using multipliers, take the **default****font size** (density = 0) and **multiply it by the scale value**.

> *Figure: Button with label text at 1x and 2x scale.*
> *Caption: For example, if a font is 14pt at 1x scale, then the font size should be 28pt when enlarged to 2x scale: (14pt) x (scale value 2) = 28.*

Components that don't include text, like progress indicators, checkboxes, or radio buttons, aren't affected by text resizing.

> *Figure: Icon button with the icon shown at 1x scale and incorrectly at 2x scale.*
> *Caption: When designing for text resizing, don't resize components without text*

> *Figure: Menu with labels at 1x scale.*
> *Caption: UI text displayed at 1x*

> *Figure: Menu with labels at 2x scale.*
> *Caption: UI text displayed at 2x in which only text and line height is enlarged; the padding between components remains the same as in the 1x UI.*

#### Designing for large type

Large type is used regularly by people with low vision and those with difficulty processing written words. They tend to increase text size:

- To make it easier to read
- To limit interruptions and focus on one task
- To avoid overwhelming their senses

Use these methods to design a product to handle large type properly.

> *Figure: Menu with labels at 2x scale.*
> *Caption: Text that is too small and dense can appear overwhelming and difficult to read*

> *Figure: Menu with labels at 1x scale.*
> *Caption: Larger text can help people focus on one decision at a time and improve understanding*

#### Methods

Avoid common text resizing issues by increasing container size, reflowing layout, enabling scrolling, and adding tooltips.

> *Figure: Side by side of 4 commonly found issues when resizing text up.*
> *Caption: 1. Unresponsive container; unintentionally clipped text 2. Unresponsive text 3. Overlapping elements 4. Unwanted truncation*

##### **Increase container size**

Resizing containers can prevent text from overlapping, clipping, or truncating.

Consider how text might reflow in a way that allows the eye to follow the end of one line to the beginning of the following line.

##### **Reflow the layout**

Consider reflowing the layout, especially when components grow very long. To accommodate larger text, components can be stacked on top of one another, rather than fixed side-by-side.

> *Figure: left: buttons placed side-by-side. Right: buttons stacked on top of one another.*
> *Caption: 1. UI displayed at 1x: buttons positioned side-by-side in a standard layout 2. UI displayed at 2x: buttons stacked to fit the limited horizontal width after text is resized*

##### **Enable content to scroll**

When long strings of enlarged text don’t fit on one screen, consider adding a scrollbar to provide access to more content.

Vertical scrolling is preferable to horizontal. Users should only be asked to scroll in one direction, rather than both vertically and horizontally.

> *Figure: Dialog with a lot of text at 2x size. The text is cut off but accessible when scrolling.*
> *Caption: Some screens may not be able to resize and display necessary content. In this situation a scrollbar can be used to access more text.*

##### **Use touch & hold tooltips to provide enlarged labels**

Some components, such as app bars and navigation bars, position text in spaces with stricter space and character limits. In these situations, you can add a tooltip to display enlarged content in the UI.

In this case, the text size in the component remains displayed at 1x while the scaled up text is displayed in a tooltip on touch & hold.

Tooltips are the best choice for displaying enlarged text in:

- Top app bar
- Navigation bar
- Navigation rail
- Tabs, when fixed to the top of a screen and don’t move off-screen upon scrolling

> *Figure: Tooltip on navigation rail displays scaled up label text.*
> *Caption: Scale up text in an adjacent tooltip to maintain space in a UI for consuming content.*

---

<a id="building-for-all"></a>

# 5. Building for all

*Building for everyone with everyone*

<a id="building-for-all--user-needs"></a>

## User needs

Product teams can't always represent all of their users, but they can better understand different people’s experiences and needs by working with communities, organizations, experts, and researchers. Including perspectives of those who are often overlooked leads to building more helpful products for everyone.

### Dimensions of experience

Considering people’s attributes and environments can help:

- Ensure you take into account a variety of lived experiences
- Discover insights into who to collaborate with to gather different perspectives
- Expand product benefits to more people

Keep this evolving list in mind when you conduct research and design, comprehensive testing, and marketing:

- Age
- Culture
- Disability
- Education and literacy
- Ethnicity
- Gender
- Geography and global relevance
- Physical attributes
- Race
- Religion
- Sexual orientation
- Socioeconomic status
- Technology proficiency

<a id="building-for-all--co-design"></a>

## Co-design

Co-design supports innovation by involving the people who use a product or service in the creation process and goes beyond traditional user research. Prioritize engaging with people of varied backgrounds and experiences and remember that building with everyone is an ongoing process. By actively engaging with communities that are often overlooked, you can build products that are more beneficial for everyone. Validate your assumptions and discover new opportunities by conducting market research with a broad range of people.

### Questions to consider

- What are some opportunities to address user needs keeping in mind attributes of people and their contexts?
  - Who else can benefit from the product?
  - What are their needs?
  - How are you making sure overlooked communities are included in ongoing testing?
- How are you engaging community members and experts early and often throughout the development process?
  - How will their feedback shape key decisions about feature priorities, functionality, and messaging?
  - How can you continue to apply these insights as you move from the ideation phase to other stages of product development?
  - What are some opportunities to gain even more insights?
- What are the risks and potential harms if you exclude people from overlooked communities?
  - How can you address them?
- If your tool uses ML or AI, what can you do to mitigate the risk of bias? This [collection of resources](https://design.google/library/people-ai-research) can help.

---

<a id="content-design-overview"></a>

# 6. Content design: Overview

*UX writing and information design make UIs easy to use*

- UI text should be clear to anyone
- Follow [Associated Press (AP) Style](http://www.apstylebook.com) unless noted otherwise

> *Figure: UI content templates for various components.*

## Resources

| Type | Resource |
| --- | --- |
| Design | [AP Stylebook](https://www.apstylebook.com/) |

## What’s new

- Updated content and organization
- Updated guidance on first-person pronouns
- New examples and illustrations

---

<a id="content-design-alt-text"></a>

# 7. Content design: Alt text

*Effective alt text describes the meaning and context of images for screen reader users*

## How to write great alt text

### Overview

Alternative text (alt text) refers to off-screen text that is used by screen reader accessibility software. Screen readers read out visible content such as paragraph and button text, as well as hidden content, including alt text for icons and headings.

Alt text also displays when an image doesn’t load. It tells people what they need to know about an image if they can’t see it.

> *Figure: 4 tin mugs and appropriate alt text.*
> *Caption: Write alt text for images to provide context to screen reader users. **Alt text: Two large and two small tin mugs.***

> *Figure: 4 tin mugs with file name as alt text.*
> *Caption: Avoid leaving the automatically generated file number as alt text. **Alt text: jpg - 0223939-330***

### When to use alt text

If you remove the image from the page and no information is lost, then the image is decorative and doesn’t need alt text or a caption.

An image can be marked decorative using a null alt attribute, such as **alt=””** in HTML, which will hide the content from screen reader users.

> *Figure: A bitcoin decorative image in a crypto article.*
> *Caption: Images that don’t add information don’t need alt text. **Alt text: “”***

### Focus on the meaning of the image

Describe the context and overall meaning, rather than focusing on the details. For example, in a shopping app, focus on the item for sale rather than the things around it.

Alt text can also help improve SEO, but its primary purpose should be to make sites usable for all.

> *Figure: Watering can in a shopping app and good alt text.*
> *Caption: Focus on the important part of the image. **Alt text: A Scandinavian-style, copper-handled, cream-colored watering can.***

> *Figure: Watering can in a shopping app and overly detailed alt text.*
> *Caption: Avoid detailed descriptions that don’t contribute to the image’s meaning. **Alt text: On a window sill, a child’s hands pours from copper handled cream colored watering can into a phoenix plant in a grey pot.***

### Keep it short

The recommended length for alt text is 140 characters.

If alt text is too long, it may be cut off by some screen readers, which is a poor user experience.

> *Figure: Relates idea of keeping alt text to a max of 140 characters.*
> *Caption: Write brief alt text. **Alt text: A small happy dog hanging out the passenger window of a vintage car.***

> *Figure: Long alt text can be overwhelming and ineffective.*
> *Caption: Don’t write more than 140 characters of alt text. **Alt text: An aqua colored vintage car is driven by a woman in a cowboy hat. A poodle-mix dog sits in the passenger seat with its tongue out and paws out the window.***

### Don’t start alt text with “image of”

Screen readers announce “image” when they come across an image. If your start your alt text with “image of” a screen reader will announce “image, image of.”

> *Figure: Makes the point of not using “image of” to start alt text.*
> *Caption: Describe the image, rather than the format. **Alt text: A wooden box of artisan sourdough bread is carried by a baker.***

> *Figure: Makes the point that poor alt text starts with “Image of.”*
> *Caption: Avoid writing “image of." The screen reader will announce it’s an image. **Alt text: Image of a wooden box of artisan sourdough bread is carried by a baker.***

## Context and nearby text

### Context matters

Use adjacent text to establish the context and word choices for alt text. Adjacent text includes all of the text near an image, such as body text, captions, and headlines.

Don’t repeat the caption in alt text. It’s against best practices because the user will hear the same text twice, which is a poor experience.

Be consistent in your word choices. For example, don’t use “antique” in a caption and “vintage” in the alt text.

> *Figure: Shopping app with image of a chair in a bathroom.*
> *Caption: Alt text should always relate to the context. **Alt text: Brown oak dining chair.***

> *Figure: Home decorating blog post heading and caption and image of a wooden chair in bathroom.*
> *Caption: Change alt text for an image depending on where it’s used. **Alt text: Books on a wooden chair next to a vintage bathtub.***

### Alt text is subjective

Alt text is another layer of creative expression and should support the goals and style of its context.

The same image should have different alt text in different settings. Use the information in the app or article and the caption to decide what to emphasize in the alt text.

> *Figure: Shows idea of alt text supporting the caption.*
> *Caption: Make alt text consistent with the caption. **Alt text: A well composed photo of a photographer waiting for the perfect shot of sailboats.***

> *Figure: Shows idea of alt text missing key information from the image.*
> *Caption: Don’t ignore the caption. Information in alt text should correspond to adjacent text. **Alt text: A black and white photo of a woman standing on a pier while looking at sailboats.***

> *Figure: Shows idea of alt text focussing on the meaning of the image.*
> *Caption: Focus on the meaning of the image. **Alt text: A black and white photo of woman looking at sailboats from a pier.***

> *Figure: Shows idea of alt text reinforcing the caption theme.*
> *Caption: Use alt text to reinforce ideas in the caption. **Alt text: A photographer stands on a pier between 2 dock posts looking at sailboats.***

> *Figure: Shows idea of overly detailed alt text.*
> *Caption: Don’t write alt text with details that aren’t relevant to the context of the image. **Alt text: A black and white photo of a female photographer looking at sailboats while standing between 2 dock posts on a Venetian pier.***

### Captions should benefit all users

A caption should be useful to someone who can see the image clearly, as well as a screen reader user.

Good captions support the image rather than duplicating its information. A well-written caption makes it easier to write alt text.

> *Figure: Alt text of “flying pigeons” supports the caption “Pigeons have a distinct silhouette.”*
> *Caption: Capture the meaning of the image in a few words. **Alt text: Flying pigeons.***

> *Figure: The caption and alt text are both “Pigeons have a distinct silhouette.”*
> *Caption: Don’t repeat the caption as the alt text. **Alt text: Pigeons have a distinct silhouette.***

## Types of imagery

### When to describe the type of image

Occasionally it benefits users to name the type of image. This can include:

- Chart
- Infographic
- Map
- Graph
- Screenshot
- Headshot
- Diagram

> *Figure: Map with alt text that begins with “map of.”*
> *Caption: Be careful when using alt text that describes the type of image. **Alt text: Map of Denver Rd. Park and surrounding area.***

### Charts and graphs

Alt text is particularly important for visualizations such as charts and graphs.

Visualizations can either be editorial and meant to support a specific purpose or key takeaway, or more open-ended and used for general data analysis.

Consider the core purpose of the chart or graph, and what information someone would need to use it.

Link to the data that generated the chart or graph, if it’s available.

> *Figure: Summary of interest in Manchester City, which is almost double that of Liverpool. Manchester interest peaks at 100 at 6pm. Liverpool peaks at 40 at 3am and 12:30pm.*
> *Caption: Summarize the main purpose of the data. Here, the chart involves interest in Manchester City and Liverpool.*

When possible, explain the key takeaways and meaning in context, rather than detailing every data point.

A general formula for chart alt text would be: “Summary of [data type] + [reason for showing the chart].”

> *Figure: Alt text that summarizes the meaning of the chart.*
> *Caption: Capture the meaning of the chart, along with key data points **Alt text: Summary of interest in Manchester City, which is almost double that of Liverpool. Manchester interest peaks at 100 at 6pm. Liverpool peaks at 40 at 3am and 12:30pm.***

> *Figure: Alt text for a chart that details too many data points.*
> *Caption: Avoid copying data points **Alt text: Interest in Manchester City: 12am=40, 12pm=56, 6pm=100, 9pm=45. Liverpool interest 12am=20, 12:30pm=40, 6pm=30, 9pm=20.***

**Charts for editorial use**
Charts with an editorial focus are used to support a key takeaway. This takeaway and the main data points confirming it should be the focus of the alt text. To create the alt text, leverage existing content from the body text, labels, and any text in the graph.

For example, a chart from a weekly digest showing highlights of physical activity may have a written summary of the total change in step count. This can be used in the alt text.

> *Figure: A fitness digest with a takeaway and metric highlighted in sample alt text.*
> *Caption: In charts with an editorial focus, highlight the main takeaway and metrics **Alt text: Your step count was 55% higher this week vs last week with 4,106 additional steps on average.***

**Charts for analysis**

Charts for analysis are meant to be reviewed as a whole, and offer pieces of data to be analyzed. They can be dense, appear alongside related charts, and have many takeaways.

For charts that have one or two key takeaways, include these insights in the alt text.

To avoid introducing unintentional bias in charts with many possible takeaways, highlight opportunities for exploration, such as a link to the data’s source. Emphasize key data points or mention that there isn’t a single takeaway.

> *Figure: Chart for analysis with alt text that describes general structure and provides link to data.*
> *Caption: In charts used for analysis, mention the general structure, and highlight opportunities for more investigation **Alt text: Comparison of annual high, avg, and low temperatures. Visit the link provided to explore the data in detail.***

> *Figure: Chart for analysis with alt text that inaccurately summarizes it.*
> *Caption: Don’t summarize a chart used for analysis **Alt text: High, average, and low temperatures varied widely over the course of the year.***

**Use interactive charts**

To improve the screen reader experience,  consider using interactive charts instead of static images, especially for complex visualizations that are used for analysis. For interactive charts, a tooltip can show additional detail for specific data points.

See [Top Tips for Data Accessibility](https://m3.material.io/blog/data-visualization-accessibility) for more ways to make these visualizations accessible.

> *Figure: Chart for analysis with alt text that describes general structure and provides link to data.*
> *Caption: Use interactive charts for complicated visualizations*

### Video and motion alt text

As with still images, if the animated information isn’t elsewhere on the screen, then it is informative and needs alt text.

Long-form video content uses video description to narrate the visual elements of a video, so it doesn’t need alt text.

> *Video: A tooltip labeled “star” appears when a cursor hovers over a star icon.*
> *Caption: Summarize the action in a video or animation*

Alt text on informative GIFs or motion assets should highlight the important points. Think of a heading or title you might give it, and that’s likely your alt text.

> *Figure: alt=""*
> *Caption: Write alt text that summarizes the motion asset. **Alt text: A tooltip labeled “star” appears when a cursor hovers over a star icon.***

> *Figure: alt=""*
> *Caption: Don’t write about every aspect of the motion. **Alt text: A hand-shaped cursor lands on a star-shaped icon and then a tooltip labeled “star” appears below the star.***

---

<a id="content-design-global-writing"></a>

# 8. Content design: Global writing

*Global writing is easier to read, understand, and translate. This guidance is for all American English that is localized.*

<a id="content-design-global-writing--overview"></a>

## Overview

### Overview

#### Global writing

Global writing is the practice of writing inclusively for many cultures and optimizing for localization. This makes writing easier to read, understand, and translate. Writing for localization is necessary when a product will be translated, but can also be a helpful lens when writing for anyone.

> *Figure: 3 apps in different languages.*

<a id="content-design-global-writing--word-choice"></a>

## Word choice

### Word choice

#### Use global examples & explain local references

References to local places, holidays, and companies won’t always make sense to global audiences.

> *Figure: Empty wishlist screen that references the holidays*
> *Caption: Use generalized, global examples. Most countries and cultures have holidays.*

> *Figure: Empty wishlist screen that references Christmas*
> *Caption: Don’t call out a specific country or culture’s holiday*

If it doesn’t make sense to use a global example, explain the reference in the message description so the translator can substitute a locale-specific example. Some instances where local references should be called out include:

- Locations
- Names (common first names and nicknames)
- Currencies
- Temperatures
- Date formats
- Providers (internet and cable)

> *Figure: Empty state that references New York with message description about replacing New York with a well-known city in other languages*
> *Caption: Help translators understand the context by adding message descriptions*

#### Use short, simple sentences

Break text into shorter sentences. Use bullets or separate content into sections with headings.

Other languages average at 1.5 times longer than English, so text that’s short may be long when translated.

> *Figure: 2 screens side by side, in English and German*
> *Caption: Many languages, like German, are longer than English*

#### Avoid abbreviations

Abbreviations don’t translate well and can be confusing out of context. Spell things out whenever possible.

However, common abbreviations for time are acceptable.

> *Figure: Dialog with options that aren’t abbreviated*
> *Caption: Use clear names to refer to things*

> *Figure: Dialog with options that are abbreviated*
> *Caption: Avoid abbreviations. If they're used, provide their meaning in message descriptions.*

#### Clarify pronouns

Using pronouns, like “it,” can get tricky when translators are working with small, unconnected strings of text and when nouns have genders in many languages. Repeat the noun, or clarify the noun in a message description.

> *Figure: Photo app with snackbar that reads “Couldn’t move photo”*
> *Caption: Using nouns instead of, or in addition to, pronouns can help clarify future and past user actions*

> *Figure: Photo app with snackbar that reads “Couldn’t move it to ‘Travel’ folder because it’s unavailable”*
> *Caption: Avoid using pronouns when it’s unclear what nouns they’re referring to, especially when explaining user actions*

#### Clarify “this” and “that”

Don’t start a sentence with "this" or "that" unless it's immediately followed by the noun. When the noun is unclear, the sentence is more difficult to translate.

> *Figure: Form with clear writing that doesn’t use “this” or “that”*
> *Caption: Make sure it’s clear who text is referring to*

> *Figure: Form with a subhead that reads “This can be seen by your IT administrator.” It’s not clear what “this” refers to.*
> *Caption: Avoid using “this” and “that”*

#### Avoid idiomatic, colloquial, and polite expressions

Idiomatic or colloquial phrases can be confusing if the meaning isn’t clear. If you use them, clarify the purpose and context of the phrase to help the translator choose an appropriate alternative.

Avoid polite expressions, such as “Please,” “Sorry,” and “Thank you,” especially in error messages. However, "please" may be used when asking the user to do something inconvenient.

> *Figure: Empty state with illustration that reads “Let’s go”*
> *Caption: Clear, everyday language can be used in an expressive and whimsical way when paired with imagery*

> *Figure: Empty state with illustration that reads “Let’s get this party started”*
> *Caption: Idiomatic phrases can be difficult for everyone to understand and for translators to localize*

#### Reduce technical jargon

Technical terms don't always translate. Descriptions should be simple, and in some cases literal, to avoid confusion when translating.

> *Figure: Dialog that prompts people to sign up to try new products*
> *Caption: Plain language is easier for everyone to understand*

> *Figure: Wordy and confusing dialog that prompts people to sign up for new communication preferences*
> *Caption: Confusing language makes it difficult for people to understand the actions they’re taking*

#### Clarify ambiguities

Some words have multiple meanings. For example, “traffic,” “filter,” and “change” can be used as either nouns or verbs. Avoid using both meanings of the word in the same string or body of text. If a word has the potential to be confusing, provide as much context as possible in the message description so the translation will be accurate.

> *Figure: Screen displaying devices and speakers at home, next to bottom app bar with “home” button*
> *Caption: Clarify words that have multiple meanings. “Home” could reference a homepage or where someone lives.*

---

<a id="content-design-notifications"></a>

# 9. Content design: Notifications

*Notifications help people see information they need or want at the right time*

Notifications should:

- Be about the user, not the product
- Be precise, timely, actionable, contextual, and relevant
- Give users easy controls to opt out
- Not be used to send unsolicited ads

### Put important information at the top

Put the most important info at the beginning and make it easy to understand. People skim rather than read, often in an F shape. When it makes sense, try to move the most critical information to the front of sentences, rather than the end, where it may get overlooked or truncated.

> *Figure: Three notifications from Google apps that include the point of the notification in the header.*
> *Caption: Prioritize the most important information*

> *Figure: Three notifications from Google apps that include app names repeated in the header, instead of important information.*
> *Caption: Don't waste characters on app names, niceties, or unimportant information*

### Tell users what they can do

If you’re prompting someone to take action, make that clear. CTAs should be concise, specific, and actionable. If you know what motivates people to take action, add it.

> *Figure: Two notifications from Google maps that include actionable information in the header.*
> *Caption: Clearly guide the user to their next action*

> *Figure: Two notifications from Google apps with non-actionable headers.*
> *Caption: Don't bury next steps*

### Make it relevant and personal

A notification shouldn’t be sent to everyone. The more you broaden the audience and the message for a notification, the more you risk being irrelevant. Consider user segments, in-app behavior, and personalized information to make sure notifications go to people who will benefit most from them.

> *Figure: A Google maps notification in Memphis, TN that’s personalized to the user’s location downtown.*
> *Caption: Be specific to capture user attention*

> *Figure: A Google maps notification in Memphis, TN that’s generic to the city, rather than the area.*
> *Caption: Don’t be so generic as to lose value*

### Avoid dynamic text

Dynamic text are words that are implemented by engineering to change based on the user or context, like adding a user’s campaign name to headline or “good afternoon” when users log in at certain times.

Try not to use dynamic text in notifications. It often breaks character limits, especially in headlines when translated. Text that gets truncated in the headline will not expand, even in expandable notifications. If you must use dynamic text in the headline, try to pair it with no more than one additional word. Create a backup notification that fits the character count when your primary notification won’t.

> *Figure: Two notifications, one with dynamic text in the body, and the other with dynamic text in the header that’s formatted to always be short.*
> *Caption: Place dynamic text in the notification body, where there is more space. If you place dynamic text in the title, keep it very short.*

> *Figure: Two notifications with dynamic text in the header that’s too long and truncates.*
> *Caption: Don’t place dynamic text in a long notification title*

### Mind your characters

Stay within these suggested character counts so text doesn’t get cut off:

- Title: <29 chars
- Collapsed body: <40 chars
- Expanded  body: <80 chars; start with collapsed body and add to it
- Button: 1-2 buttons (1-2 words each)

There’s more room for text on later versions of Android, but these limits are still recommended to prevent truncation on smaller devices.

> *Figure: A short, relevant, and informative notification.*
> *Caption: Keep notifications short and information-dense*

### SMS messages

SMS helps users get messages when they might not have access to their Google Account. It’s used for important or urgent communication only.

SMS breaks into multiple messages after a certain number of characters, resulting in increased costs. To avoid this, stick to the following character limits:

- Latin languages:  <160 characters
- Non-latin languages: <134 characters

If translation is needed, let translators know about the character limits in the message description.

> *Figure: An SMS notification that’s brief and truncates sensitive information.*
> *Caption: SMS messages should be brief and important*

> *Figure: An SMS notification that’s too long with too many links.*
> *Caption: Don’t use full emails or website links for text length*

### Emoji with caution

Use emoji sparingly. Many don’t translate and aren’t universally understood across cultures. Experiments show that face and hand gesture emoji perform better than generic emoji because they tell a better story. Emoji should enhance content, not replace it.

Since it’s not clear to users whether emoji mean we’re sympathizing with them or attempting to project our feelings onto them, don’t use emoji to accentuate bad news. In experiments, there was a strong negative reaction to negative emoji, such as frowning face, anguished face, and weary face.

Gen Z adds another cultural nuance to emoji by [inventing new meanings](https://www.textnow.com/blog/the-next-generation-of-emojis-gen-z-explained/) that go beyond the official or literal [definitions](https://emojipedia.org/).

> *Figure: A notification about coffee with a coffee emoji at the end of the header.*
> *Caption: Use emoji only to enhance a message*

> *Figure: A notification about high traffic volume on a route to work that uses upset emoji. A notification about coffee that substitutes a coffee emoji for the word “coffee.”*
> *Caption: Don’t add negative emotions to a message. Don’t replace words with emoji.*

### Don’t overdo delight

What seems funny or cute may not come across that way. When vying for limited user attention, be useful. Don’t focus on delight: delicately added and tested polish can better support Google’s brand.

> *Figure: A notification that’s short and effective*
> *Caption: Prioritize straightforward and useful messages*

> *Figure: A notification that’s meant to be funny, but comes across as creepy where the application calls the user “human.”*
> *Caption: Jokes aren’t appropriate for notifications*

### Be day-specific

Use the days of the week. Don’t use “today,” “tomorrow,” “tonight,” or similar words. About 20% of users don’t see notifications on the day they’re sent, so “tomorrow” might be read when it’s “today” for the user.

An exception is when a notification auto-dismisses at a specific timestamp.

> *Figure: Specify the day of the week so that it makes sense if someone reads it the following day*

> *Figure: Don’t use relative terms like “today” or “tomorrow”*

### Don’t interrupt the flow

If you have notifications or emails related to the onboarding process, make sure they don’t trigger during onboarding.

> *Figure: Don't prompt the user with a notification or email that might interrupt an important moment*

### Don’t name the product (again)

An app’s name or logo is already included in a notification’s design. Use the limited space for other information.

> *Figure: Use the available space for useful information*

> *Figure: Don’t waste space repeating information that is already included by the OS*

### Opting in and out

Give users a way to opt-out of notifications in context. If you don’t, they’ll have to dig into settings and may get frustrated. If you do offer opt-outs or opt-ins, make it clear what benefit the user is getting or losing.

> *Figure: Make it easy for users to start or stop receiving notifications*

---

<a id="content-design-style-guide"></a>

# 10. Content design: Style guide

*UI text should be understandable by anyone, anywhere*

<a id="content-design-style-guide--ux-writing-best-practices"></a>

## UX writing best practices

### Explain consequences

Emphasize the results of the user’s potential action in neutral, direct language. Avoid cautions or warnings that might sound alarming, intimidating, or condescending. Focus instead on communicating the consequences of a function.

> *Figure: "Move to trash?" dialog with the message "Big birthday bash will be deleted after 30 days."*
> *Caption: Tell users what will happen if they take an action and how they can undo it*

> *Figure: "Are you sure you want to move to trash?"dialog with the message "You'll be able to find "Big birthday bash" in your trash for 30 days."*
> *Caption: Don’t misrepresent consequences or try to influence a user’s decision*

### Use scannable words and formats

People scan UI text in search of the most meaningful content to them. Help by using specific titles and headings that clearly describe a topic. When users are skimming or hurrying through an action, this organization helps them avoid mistakes and unintentional actions.

> *Figure: Easily scannable content with different headings and subheadings on a card.*
> *Caption: Use headings and subheads to prioritize and group information*

### Use sentence case

Unless otherwise specified, use sentence-style capitalization, where only the first letter of the first word in a sentence or phrase is capitalized. All text, including titles, headings, labels, menu items, navigation components, app bars, and buttons should use sentence-style capitalization.

Products and branded terms may also be capitalized.

> *Figure: Sentence-style capitalization used for the title and consequence statement in a dialog.*
> *Caption: Capitalize the first word of a sentence or phrase*

> *Figure: Title casing used for the title in a dialog.*
> *Caption: Don’t use title case capitalization. Instead, use sentence case.*

### Use abbreviations sparingly

Spell out words whenever possible. Shortened forms of words can be difficult for people to understand and screen readers to read. Avoid Latin abbreviations in UI text such as e.g. or etc. Instead, use full phrases like "for example," or "and more."

> *Figure: AM and PM abbreviations used on a clock app.*
> *Caption: When an abbreviation is appropriate, make sure it’s formatted and spelled correctly to avoid confusion*

> *Figure: Abbreviations used for months and days on buttons when there is enough space to spell them out.*
> *Caption: Avoid using abbreviations when there’s space to spell out a word*

<a id="content-design-style-guide--word-choice"></a>

## Word choice

### Pronouns

#### Use second person pronouns ("you")

Use the second-person pronouns “you” and “your” to help the user to feel like the UI is talking to them and referring to their actions

> *Figure: Offline error message saying "Your mail isn't available. Try checking your Wi-Fi connection."*
> *Caption: Write from the user’s point of view to help them take action*

> *Figure: Offline error message saying "Mail not available."*
> *Caption: Avoid writing that sounds impersonal and robotic*

#### Don’t combine first and second person

Avoid mixing "me" or "my" with "you" or "your.” It can cause confusion to see both forms of address in the same context.

> *Figure: "Your photos" is used in the description of a photo wall to emphasize the user's perspective.*
> *Caption: Write from a user’s point of view by emphasizing their perspective with “you” and “your”*

> *Figure: My' is used in the title and 'Your' in the description of a photo album.*
> *Caption: Don’t mix different forms of address in the same screen. Instead, use “you” and “your” or get rid of the pronoun.*

#### Use caution with “I” and “we”

When written on behalf of a large, global company like Google, “we” or “I” may come across as robotic or disconcerting.

Focus on the user’s point of view, rather than Google’s, and consider if it’s possible to rewrite a phrase without “we.”

> *Figure: "We're glad you're our customer" is the title of a survey by Google.*
> *Caption: Don’t use first person pronouns to speak for the voice of Google*

> *Figure: "My latest episode" and "My best match" are the titles used in a video app.*
> *Caption: Avoid using first person pronouns. Write from the user’s point of view by using second person pronouns or removing pronouns altogether.*

Some legal texts may merit an exception: “I” or “my” (the first person) emphasizes ownership in agreements or acknowledgments. For example, “I agree to the terms of service.”

> *Figure: "I agree" is used in the description of an agreement checkbox to emphasize on user's ownership.*
> *Caption: First person pronouns can help users understand when they’re making impactful decisions*

> *Figure: A part of Google ad message says, "Plus, we can assist with setting up your first campaign at no extra cost."*
> *Caption: Use caution with “we” or “our.” Even when these pronouns represent real people employed by Google, seeing first person pronouns in UI text can be confusing or jarring.*

<a id="content-design-style-guide--grammar-and-punctuation"></a>

## Grammar and punctuation

This style guide is specific to English-language UX writing. Google generally follows [Associated Press (AP) style](http://www.apstylebook.com).

### Skip periods and unnecessary punctuation

To help readers scan text, avoid using periods and other unnecessary punctuation.

Avoid using periods to end single sentences, particularly in:

- Labels
- Tooltip text
- Bulleted lists
- Dialog body text
- Hyperlinked text

Use periods on:

- Multiple sentences
- Long or complex sentences, if it suits the context

> *Figure: Example of a period removed at the end of a short sentence on a snackbar.*
> *Caption: Omit punctuation on single-line sentences*

> *Figure: Example of a period used at the end of a short sentence on a snackbar.*
> *Caption: Avoid using periods to end single sentences*

### Use contractions

Contractions can make a sentence easier to understand and scan.

However, sometimes "do not" can give more emphasis than "don't” when caution is needed.

> *Figure: Dialog with the title "You can't edit".*
> *Caption: Avoid spelling out words that can be contractions*

> *Figure: Dialog with the title "You cannot edit".*
> *Caption: Phrases that aren’t contracted can feel stiff or overly formal*

### Use serial commas

Use the serial (or Oxford) comma, except before an ampersand.

Always place commas inside quotation marks.

> *Figure: Serial comma used in an information text containing 3 items.*
> *Caption: Use a serial comma in lists of three or more items*

> *Figure: Serial comma not used in an information text containing 3 items.*
> *Caption: Don’t skip serial commas before “and”*

### Use commas for numbers between 1,000 and 1 million

Use commas for numbers over 1,000. Don’t use commas when identifying something, such as a:

- Street address
- Radio frequency
- Year

For numbers over 1 million, comma use depends on context. “Million” can be abbreviated with with “M” and the value can be rounded when the intent is to give people a sense of the volume, rather than the exact numbers.

> *Figure: Music app showing song with 23 million views, which is abbreviated to 23M*
> *Caption: Abbreviate “million” with “M” and don’t use commas when giving people a sense of volume*

> *Figure: Restaurant with 1,185 reviews, without abbreviation*
> *Caption: Use commas in numbers between 1,000 and 1 million*

### Skip colons in headings

For headings on lists of items, do not use colons. For lists within body text, use a colon.

> *Figure: Colon used after the introduction statement for a list.*
> *Caption: Use colons for lists within body text*

### Use exclamation points sparingly

Exclamation points can come across as shouting or overly friendly. Some exceptions include greetings or congratulatory messages.

> *Figure: Exclamation mark used after "Congratulations".*
> *Caption: Exclamation marks can be used to emphasize celebratory moments*

> *Figure: Exclamation mark used after a general statement.*
> *Caption: Avoid using exclamation marks for empty states and common tasks. Save it for bigger accomplishments.*

### Use ellipses sparingly

Use ellipses to indicate an action in progress or incomplete text. Truncated text may appear with ellipses, but check with your engineering partners before implementing, as this often happens automatically.

Don’t add a space before ellipses. Omit ellipses from menu items or buttons that open a dialog or start a process.

> *Figure: A process indicator shows a 45% completion state.*
> *Caption: Ellipses show an action in progress*

> *Figure: A button as part of a form has text saying "Saving" following by an ellipses.*
> *Caption: Don’t use ellipses in buttons or menu items*

### Use parentheses to define terms

Parentheses can be used to define acronyms or jargon or when referencing a source. They shouldn’t be used when adding a side note or an afterthought of a sentence.

> *Figure: Parentheses used to define an acronym.*
> *Caption: Use parentheses to define terms and jargon*

> *Figure: Parentheses used for adding an additional thought to a statement.*
> *Caption: Don’t use parentheses to add extra thoughts. If information is needed, include it in the sentence without parentheses for easier scanning and improved comprehension.*

### Skip ampersands in body text

The “&” symbol can be used instead of “and” in headlines, column headers, table headers, navigation labels, and buttons. However, when there’s room, spelling out “and” can improve readability and make scanning easier.

“And” should be spelled out in sentences and paragraphs, before the final item in a 3+ item list, and in email subject lines.

> *Figure: Ampersand used in a heading.*
> *Caption: Ampersands can be used in headlines where there's limited space*

> *Figure: Ampersand used in an email subject line.*
> *Caption: Avoid ampersands in email subject lines*

### Use dashes with caution

Dashes and hyphens can interrupt a sentence and lead to a fragmented experience, so they should be used with caution. There are three kinds of dashes:

- Em dash: —
- En dash: –
- Hyphen: -

Em dashes are best avoided in UX writing, as they indicate a break in the flow of a sentence that could be simplified using a comma, period, or new sentence.

Use an en dash without spaces to indicate a range, such as 9 AM–Noon.

> *Figure: En dash used for time range.*
> *Caption: Use an en dash without spaces for ranges*

### Use hyphens with care

Hyphens can help readers better understand how words relate to each other by binding closely related words. They can also be used to represent negative numbers, such as -100. Spaces should never be used surrounding hyphens.

Refer to the [Associated Press (AP) style guidelines](http://www.apstylebook.com) if you are unsure whether an adjective or noun phrase needs a hyphen.

| **Rule** | **Examples** | **Why** |
| --- | --- | --- |
| **Hyphenate adjective phrases** | Case-by-case basis Best-in-class performance Once-in-a-lifetime opportunity | When multiple words are used together as an adjective, they should be hyphenated |
| Cell phone number Chocolate chip cookie | However, proper nouns and common, easily understood adjective phrases don't need to be, such as "cell phone number" or "chocolate chip cookie" |  |
| **Hyphenate noun phrases** A noun phrase is two or more words acting as a noun. These phrases are hyphenated in certain cases: | Sign-off Drive-through Go-ahead | Hyphenate a noun phrase if it contains a verb followed by an adverb |
| Higher-up Most-read | Hyphenate an adjective phrase that is functioning as a noun |  |
| Jack-of-all-trades Stick-in-the-mud | Some noun phrases, especially long or complicated ones, are always hyphenated |  |
| **Don't hyphenate verb phrases** A verb phrase is two or more words acting as a verb. These should not be hyphenated. | Look out for falling rocks  Please drive in and drop off your car  Check in to the room when you arrive | Don't hyphenate a verb followed by an adverb or preposition if it's functioning as a verb phrase. For example, "check in" would not need a hyphen when used as a verb, such as "check in to the room," rather than as a noun, like "the next check-in." Also, note that since "in" is a part of the verb, it can't be combined with "to" to form "into," since check into doesn't mean the same as check in to. |

### Use italics sparingly

Italics typically aren't easy to read. When emphasizing text, use bold weight instead.  

However, italics can provide unique emphasis when applied to a single word or phrase, like a name or title.

> *Figure: Dialog with Home Laptop in italics while rest of supporting text is not italicized.*
> *Caption: Italicize a word or phrase*

> *Figure: Dialog with all supporting text in italics.*
> *Caption: Don’t italicize a sentence*

### Don’t use caps blocks

Avoid using caps blocks altogether; they're not accessible.

> *Figure: UI for Maps showing description of a location with a single word in a caps block.*
> *Caption: Don't use caps block. Use sentence case for all product text.*

---

<a id="customizing-material"></a>

# 11. Customizing Material

*Customization creates unique branded products with familiar patterns and accessible interactions*

> *Figure: Examples of 4 identical mobile UI screens using 4 different color sets*

## Dynamic color makes personal devices feel personal

M3 opens up new possibilities for both brand colors and individual color preferences to converge in one-of-a-kind experiences. The color system embraces the need for color to reflect an app’s design sensibility, while also honoring the settings that individuals choose for themselves.

By enabling dynamic color, an app can retain the colors that define and differentiate a product, while also giving users more control over the styles that matter most to them.

#### Applying a brand color system

With dynamic color and M3 color schemes, your app’s colors automatically adapt and integrate with user settings.

M3 supports systematic applications of custom parameters to help define and maintain the styles that convey your brand.

The color system automatically handles critical adjustments that provide accessible color contrast, legibility, interaction states, and component structure. Dynamic color also works for custom (non-Material) components.

> *Figure: Animation showing 3 different source colors cascading through a UI to recolor elements on the screen*
> *Caption: Apps can take on an array of colors from baseline schemes, user-generated dynamic colors, or custom colors*

## Get started

To take advantage of personalization features, you’ll need to **build a custom color scheme with the M3 color system**.

In order for your app to respect a user's device and app-level settings, **you'll implement a custom theme that user-generated color schemes can map to**.

Additionally, using a custom theme ensures that your app has a fallback color scheme available for users who don't enable dynamic color.

> *Figure: collage of views of a mobile UI that show a user's setting and preference for a green primary color flows through system UI harmoniously*
> *Caption: A user-generated color scheme can flow through apps that use a custom theme*

### Set-up and tutorials

Dynamic color is both a user setting and a developer choice. You can apply dynamic color selectively to work alongside your brand color scheme. For example, a profile or account screen in your app can reflect a user’s color scheme settings, adding individuality to a personal space in an app.

#### Set-up

- Your existing brand parameters can be integrated with Material Design for consistent application across your product
- You can also start from scratch with Material Design and create a new, complete color system for a project

#### Dynamic color tutorial

The [dynamic color codelab](https://goo.gle/visualize-dynamic-color) is a hands-on walkthrough that helps visualize how designs and brand colors interact with dynamic color. It helps take you to the next steps in applying color to your designs using the [Material Theme Builder](https://goo.gle/material-theme-builder-figma) plugin for Figma.

#### Material Theme Builder

With built-in code export, the [Material Theme Builder](https://goo.gle/material-theme-builder-figma) Figma plugin makes it easy to visualize your designs, migrate to the M3 color system, and take advantage of dynamic color.

The Material Theme Builder creates **color and type tokens** that can be exported into multiple code formats. Tokens are an important tool for creating and maintaining a source of truth for style values. The Figma plugin creates tokens in the form of Figma styles to connect with existing mock-ups, brand style guides, and even design systems.

[Material tokens](https://github.com/material-foundation/material-tokens) are ready to use in formatted theme files, including [Design System Package (DSP)](https://github.com/AdobeXD/design-system-package-dsp). A DSP is a cross-platform file format that represents design system information. [Learn more about design tokens](#design-tokens--overview).

> *Figure: Example of the start screen for the Material Theme Builder Figma plugin. The plugin UI is shown alongside a range of purple tones as an example of a color palette that can be generated.*
> *Caption: The Material Theme Builder Figma plugin helps you create custom color schemes and export to multiple code formats*

## Custom color schemes

The Material Theme Builder helps create custom color experiences, whether you're working with established brand parameters or have yet to define your app's colors.

In the Material Theme Builder you can identify and input one or more color to define your color scheme. Adding a second or third color is optional and will influence the resulting color scheme.

Mapping your app colors to the custom scheme's source colors aligns the roles and logic of [dynamic color in M3](https://m3.material.io/styles/color/dynamic).

**Brand colors** can be added to the tool as a single-use color or as a complete brand palette with a range of tones that lend consistent, comprehensive color expression across your app.

If your app uses a single brand color or a limited brand palette, you can input your primary brand color as your custom color scheme's source color. The input color will be used to generate a scheme that provides you with complementary tones to round out a scheme.

> *Figure: Four color swatches are seen first in isolation and then as inputs to the material theme builder UI. Then, the color inspiration and typeface combine in a final UI for a plant brand app.*
> *Caption: Examples of brand attributes (left) that can be used to generate and apply a dynamic color scheme (right)*

### Color roles

Depending on the purpose in a UI, key colors are assigned roles that map to elements in components. The five essential color groups with role assignments are:

- Primary
- Secondary
- Tertiary
- Neutral
- Neutral Variant

An input color generates a tonal palette that's used to fill the range of color roles needed, such as primary, on-primary, and primary container. [Learn more about using color roles](https://m3.material.io/m3/pages/color-roles/)

> *Figure: A mobile UI is seen with diagram labels showing where specifc elements have been mapped to specific colors, such as on-surface, or primary.*
> *Caption: Examples of color roles in the Plant Care UI mapped to design tokens*

---

<a id="desktop"></a>

# 12. Desktop

*Create desktop experiences with adaptive layouts and multiple inputs*

<a id="desktop--overview"></a>

## Overview

- People can use any Android app in a desktop environment by opening it on a Chromebook or Googlebook, docking a tablet to a folio, or connecting a phone to an external monitor
- Design apps so they’re easy to use on desktop, rather than feeling like a stretched mobile app
- Take advantage of the expanded space and longer viewing distances, and consider denser layouts that show more information at once
- Use adaptive [components](#desktop--components) and [layouts](#layout-overview--adaptive-design) so apps scale smoothly across [breakpoints](#layout-breakpoints)
- Support external devices for efficient navigation across every input type, including mice, trackpads, and physical keyboards

### Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460) (Figma) | Available |
| [Android design guidelines](https://developer.android.com/design/ui/desktop) | Available |  |
| [Material layout guidelines](#layout-overview--overview) | Available |  |
| Implementation | [Android large screen dev docs](https://developer.android.com/guide/topics/large-screens) | Available |
| [Jetpack Compose](https://developer.android.com/jetpack/androidx/releases/compose-material3) | Available |  |
| [Android media query API](https://developer.android.com/develop/adaptive-apps/guides/mediaquery) | Available |  |

### Design principles

#### Adaptive from the start

Adapting an app to the desktop experience shouldn’t be an afterthought. Design an app's layout and information hierarchy in a flexible and modular way, so it can seamlessly adapt from mobile to a larger screen.

[More on adaptive design](#layout-overview--adaptive-design)

> *Figure: 4 devices: tablet, mobile, laptop, and desktop.*
> *Caption: Design layouts to adapt seamlessly from mobile to expanded windows*

#### More screen, more done

Use the expanded window to show more information in a denser layout. Don’t simply scale elements to fill empty space.

[More on desktop layouts](#desktop--layout)

> *Figure: Desktop document editor showing full-page text beside an open comments side panel in a single expanded window.*
> *Caption: On desktop, use dense layouts to take advantage of the large screen*

#### Refine the motion

Desktop transitions can be faster with small elements and short distances because the screen is unobstructed. When moving large elements across long distances, slow down or simplify transitions to prevent visual overwhelm.

> *Video: In mobile and desktop email views, a navigation rail collapses and expands at different speeds.*
> *Caption: Motion duration should adjust based on distance and element size*

#### Multitasking at the core

People expect to work on more than one thing at a time on desktop. While the multi-window OS supports working across apps, allow people to multitask within an app too.

> *Figure: Overlapping desktop windows showing a multi-pane email app and a video playing in the left corner.*
> *Caption: In-app panels and multi-window views support concurrent workflows*

#### Balance efficiency with simplicity

While mobile design focuses on simplicity, people expect to accomplish more in fewer steps on desktop.

Balance shorter task flows with clear layouts to avoid overwhelming people with information.

> *Figure: Desktop photo app with a collapsed navigation rail, organized multi-column image grid in the primary pane, and item details in a supporting pane.*
> *Caption: Desktop workflows should balance density with visual clarity*

#### All input types are equally important

People frequently switch between touch, pointer, and physical keyboard inputs while on desktop. Support pointer and keyboard interactions to ensure efficient navigation across every input type.

[More on desktop interactions](#desktop--interaction)

> *Figure: 3 inputs: hands using touch on a screen, typing on a physical keyboard, and controlling a mouse.*
> *Caption: Support all input types, including touch, keyboard, and pointer*

<a id="desktop--layout"></a>

## Layout

### Adaptive desktop layouts

Desktop apps typically open at medium or large [breakpoints](#layout-breakpoints) and can expand to extra-large. The quality bar is higher because of the larger window sizes and people’s expectation for greater information density. Make sure the app makes good use of the expanded space.

Use these guidelines to scale a mobile app to a desktop layout.

#### Use adaptive pane layouts

Consider using multi-column or multi-pane layouts for [medium](#layout-breakpoints--medium), [large](#layout-breakpoints--large-extra-large), and [extra-large breakpoints](#layout-breakpoints--large-extra-large) to show more content at once.

If keeping a single pane on desktop, cap and center the content width to avoid looking like a stretched phone UI.

[More on pane layouts](#layout-scaffold--panes)

> *Figure: A mobile app shown on desktop is capped and centered on the screen.*
> *Caption: Cap and center content in single-pane layouts to avoid stretched views*

#### Consider navigation & usability

Start with Material canonical layouts to automatically adapt mobile layouts to fill the available space on desktop. These make app navigation simple and predictable:

- [Feed](#layout-canonical-examples--feed)
: For long scrolling pages of content
- [List-detail](#layout-canonical-examples--list-detail)
: For selecting and opening an item, like chat or email
- [Supporting pane](#layout-canonical-examples--supporting-pane)
: For showing additional tools or supporting information

[More canonical layout examples](#layout-canonical-examples--overview)

> *Figure: A desktop app has an expanded navigation rail and a supporting pane with a list of “Lessons in this course.”*
> *Caption: Add columns or panes to support faster navigation and richer workflows*

#### Adapt components

Material components can adapt their layout across breakpoints to optimize space and support mouse and keyboard inputs.

For example, at medium and larger breakpoints, changing the [navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.") to a [navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.") gives more vertical space to the content.

[More on adapting components for desktop](#desktop--components)

> *Figure: A clock timer mobile UI has a navigation bar which switches to a navigation rail on a tablet.*
> *Caption: A navigation bar on mobile should adapt to a navigation rail in larger windows*

<a id="desktop--components"></a>

## Components

### Adapt components for desktop experiences

Components like [navigation rails](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices."), [menus](https://m3.material.io/components/menus "Menus display a list of choices on a temporary surface."), [side sheets](https://m3.material.io/components/side-sheets "Side sheets show secondary content anchored to the side of the screen."), [dialogs](https://m3.material.io/components/dialogs "Dialogs provide important prompts in a user flow."), and [carousels](https://m3.material.io/components/carousel "Carousels show a collection of items that can be scrolled on and off the screen.") are optimized for larger screens and desktop inputs.

#### Don’t overstretch components

While full-width [buttons](https://m3.material.io/components/buttons "Buttons let people take action and make choices with one tap.") and [text fields](https://m3.material.io/components/text-fields "Text fields let users enter text into a UI.") work well on mobile, they can feel imprecise on large screens. On desktop, maintain default component widths and padding, and don’t stretch these components to fill the pane.

#### Use navigation rails

If a mobile app uses a [navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices."), switch to a navigation rail at [medium breakpoints](#layout-breakpoints--medium) and above.

At [extra-large breakpoints](#layout-breakpoints--large-extra-large), consider expanding the navigation rail by default to improve label readability.

> *Video: A collapsed navigation rail in a clock app expands and shows more menu items.*
> *Caption: Use navigation rails at medium breakpoints and above, and consider expanding them by default at extra-large breakpoints*

#### Replace bottom sheets

On mobile, [bottom sheets](https://m3.material.io/components/bottom-sheets "Bottom sheets show secondary content anchored to the bottom of the screen.") are easy to reach, and their attachment to the device edge and scrim creates an immersive view.

However, on desktop, bottom sheets often require excessive cursor travel and can obstruct primary content. For an improved desktop experience, consider replacing bottom sheets with:

- Context menus
- Side sheets
- Dialogs

If using a bottom sheet on desktop, it must be detached from the bottom edge of the window.

> *Figure: Mobile map UI with a bottom sheet anchored to the bottom edge with 6 actions.*
> *Caption: Bottom sheets provide an easy-to-reach view on mobile devices*

##### Context menus

Use right-click [context menus](https://m3.material.io/components/menus "Context menus provide actions for a specific element, like an image or highlighted text, and usually open with a secondary click.") when replacing bottom sheets triggered by press-and-hold or overflow actions on mobile.

> *Figure: Satellite map on desktop with a context menu with 5 actions next to a pointer cursor.*
> *Caption: Replace press-and-hold bottom sheets with right-click context menus on desktop*

##### Side sheets

Use a [side sheet](https://m3.material.io/components/side-sheets "Side sheets show secondary content anchored to the side of the screen.") with no scrim to show complex tools or configuration panels on desktop without obstructing the main content.

> *Figure: Satellite map on desktop with a side sheet with 6 location options.*
> *Caption: On desktop, use side sheets to display tools or configuration panels alongside the main content*

##### Dialogs

Use a [dialog](https://m3.material.io/components/dialogs "Dialogs provide important prompts in a user flow.") when replacing modal bottom sheets that require a decision, since attention on desktop is focused higher on the screen.

> *Figure: Satellite map on desktop with a centered dialog displaying pin coordinates and 2 action buttons.*
> *Caption: On desktop, use a dialog to keep important decisions in the person's line of sight*

#### Ensure carousels work with desktop inputs

For better cursor and keyboard interaction control, [carousels](https://m3.material.io/components/carousel "Carousels show a collection of items that can be scrolled on and off the screen.") can display direct targets for navigation when [hovered](#interaction-states).

Only hero carousels have built-in next and previous actions. If adding these buttons to other carousels, they should appear when the carousel is hovered or focused.

Consider adding a **Show all** button near the carousel to give people a persistent way to view all items.

> *Video: Photo carousel on desktop that scrolls horizontally. When a pointer hovers on it, previous and next buttons appear at the leading and trailing edges.*
> *Caption: When hovered, a multi-browse carousel can show next and previous buttons*

Hero and full-screen carousels can also include pagination dots for quicker navigation.

> *Figure: Photo carousel on desktop with a hero-centered item and dot pagination showing 5 total items.*
> *Caption: A hero-centered carousel can show dot pagination*

##### Scrolling carousels on desktop

People can use a mouse wheel to scroll vertical hero carousels, or hold **Shift** to scroll horizontal carousels. On touchpad, people can scroll using a two-finger swipe. A single-pointer alternative is also required.

<a id="desktop--interaction"></a>

## Interaction

### Support desktop interactions & inputs

People navigate desktop apps using touch, pointer devices, and physical keyboards. To make sure interactions like drag and drop, zoom, and refresh work across inputs:

- Provide single-click controls
- Support keyboard shortcuts
- Show clear hover and focus states

### Drag & drop

Drag and drop allows people to quickly move or copy files, text, [cards](https://m3.material.io/components/cards "Cards display content and actions about a single subject."), [list](https://m3.material.io/components/lists "Lists are continuous, vertical indexes of text and images.") items, or [input chips](https://m3.material.io/components/chips "Input chips represent discrete pieces of information entered by a user, such as Gmail contacts or filter options within a search field.").

#### Provide clear visual feedback

Use Material [states](#interaction-states--overview) to give clear feedback throughout a drag-and-drop interaction:

- When dragging starts, apply the [dragged state](#interaction-states) and [elevation](https://m3.material.io/styles/elevation "Elevation is the distance between two surfaces on the z-axis.") to create depth and focus
- Make the dragged item translucent so drop targets are visible beneath it
- Highlight valid drop targets with a border or insertion point when an item hovers above them

All drag-and-drop actions should include a single-click alternative, like a + [icon button](https://m3.material.io/components/icon-buttons "Icon buttons help people take minor actions with one tap.") that opens a [menu](https://m3.material.io/components/menus "Menus display a list of choices on a temporary surface.") to upload an image without dragging.

> *Figure: Laptop with photo and chat apps open. A hand cursor drags a semi-transparent photo tile into the chat attachment field.*
> *Caption: Represent dragged items with translucent images to keep drop targets visible*

#### Show clear error states

Display a prohibitive cursor symbol when hovering over invalid drop targets.

If an item is dropped where the action can't be completed, it should return to its original location or visually dissolve.

> *Figure: A cursor with a red blocked badge drags a photo tile over a read-only pane in a desktop photo app.*
> *Caption: Display a prohibitive cursor symbol over invalid drop targets*

#### Make pointer dragging instant

Pointer dragging should be instantaneous, unlike touch interactions that often require a long press.

> *Video: On a laptop, a clock app time is dragged and dropped instantly into a new location, compared to a long press on mobile.*
> *Caption: Pointer drag interactions should be performed instantly*

### Zooming & panning

Support zooming and panning across pointer, keyboard, and touch inputs so people can efficiently navigate large-scale content.

#### Provide multiple ways to zoom

On desktop, people should be able to zoom with keyboard shortcuts, scroll actions, and touch gestures:

- Zoom-first content: Scroll to zoom in and out on a map
- Pan-first content: Hold **Control** or **Cmd** while scrolling a canvas
- Single-pointer control: Include dedicated + and - icon buttons
- Touchpads: Support a two-finger pinch-to-zoom gesture

> *Figure: Satellite map window with a location card, and trailing zoom + and - icon buttons.*
> *Caption: Include dedicated **+** and **-** buttons as an accessible single-pointer zoom alternative*

#### Adapt panning interactions

For zoom-first content, people should be able to pan by clicking and dragging with a mouse or touchpad once zoomed in.

For pan-first content, people should be able to pan by:

- Scrolling vertically, or holding **Shift** and scrolling horizontally
- Swiping with two fingers on a touchpad

> *Video: Satellite map window showing a pointer over alpine terrain. The map is zoomed in then pans.*
> *Caption: People should be able to swipe, scroll, or click and drag to pan zoomed-in content*

### Secondary actions

To save screen space and reduce visual complexity on desktop, consider hiding secondary actions and revealing them only when necessary.

#### Use context menus

A [context menu](https://m3.material.io/components/menus "Context menus provide actions for a specific element, like an image or highlighted text, and usually open with a secondary click.") helps people maintain focus in the main window during element-specific tasks, like copy and paste.

Context menus should open with a secondary click, a long press, or an overflow icon button.

> *Figure: Satellite map window showing a floating menu of 6 actions beside the pointer and a trailing location card.*
> *Caption: Context menus open with a secondary click, a long press, or an overflow icon*

#### Reveal actions on hover

Secondary actions can also appear when a cursor or stylus hovers over an area.

Don’t use hover as the only way to access these actions.

> *Figure: On a satellite map, a hand cursor hovers over Tremorgio Lake to reveal a location card with a "Save to atlas" button.*
> *Caption: Secondary actions can appear on hover*

### Making multiple selections

Multi-select helps people complete bulk actions.

On desktop, people can use the following pointer and keyboard interactions to select multiple items:

- Select one-by-one: **Control** + click. or **Cmd** + click (Mac)
- Select a range: **Shift** + click
- Select a group: Click + drag
- Select all: **Control** + A, or **Cmd** + A (Mac)

> *Figure: Desktop journal app with 3 items selected.*
> *Caption: People can select multiple items using **Shift** + click*

### Refreshing

When designing a refresh action, make sure to consider all input types.

On desktop, people can refresh a page by pressing **Control** + R, or **Cmd** + R on Mac.

Include a dedicated button so people using non-touch pointer devices or assistive technologies can refresh content with a single click.

> *Figure: Browser window showing a course page with a selected reload icon in the search bar.*
> *Caption: Include a dedicated button for people to refresh content*

---

<a id="watches"></a>

# 13. Watches

*Watches have special design considerations and interaction patterns*

<a id="watches--overview"></a>

## Overview

### Resources

| Type | Resource |
| --- | --- |
| Design | [About M3 Expressive](https://m3.material.io/) |
| [M3 Expressive on Wear OS](https://developer.android.com/design/ui/wear/guides/get-started) |  |
| [Figma Design Kits for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/design-kits) |  |
| Implementation | [Android Developers: Wear OS](https://developer.android.com/training/wearables) |
| [Jetpack Compose for Wear OS](https://developer.android.com/training/wearables/compose?version=3) |  |

### New in GM3 Expressive

Design expressive layouts for watches with harmonious shape, animation, color, and typography treatments. All examples shown here are based on Material for Wear OS. [More on M3 Expressive on Wear OS](https://developer.android.com/design/ui/wear/guides/get-started)

#### Designed for round screens

A new shape system with edge-hugging containers and buttons creates variety and visual balance on round screens.

[More on shape system for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/apply)

> *Figure: Watch screenshots using rounded buttons, progress bars, and page indicators.*
> *Caption: Controls for smartwatches can adapt to the form factor*

#### Expressive motion & springs

A new physics-based system makes interactions and transitions feel more alive, fluid, and natural.

[More on M3 motion physics](https://m3.material.io/styles/motion/overview)

> *Video: A settings screen scrolling through options.*
> *Caption: Use motion to make interactions intuitive*

#### Shape morphing

With shape morphing, controls respond to show interaction. Containers change corner radius.

[More on M3 shape morphing](https://m3.material.io/styles/shape)

> *Video: A number pad with buttons morphing from rounded to squared as they are pressed.*
> *Caption: Selected buttons change shape to show interaction*

#### Rich color

Dynamic color and deep tonal palettes are applied in a system of [color roles](https://m3.material.io/google-material-3/pages/color-roles#8b68e9f2-2db2-408f-b002-55adba3b6299 "Material has 26 standard color roles organized into six groups: primary, secondary, tertiary, error, surface, and outline.") to create depth and variety.

[More on color for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/color)

> *Figure: A media player on a smartwatch displaying a song title, artist, and playback controls.*
> *Caption: The color system includes three main colors and specific color roles to create depth and variety*

#### New type roles

Along with an updated and optimized [type scale](https://developer.android.com/design/ui/wear/guides/styles/typography/type-scale-tokens), new styles serve specific use cases for watches:

- [Arc](https://developer.android.com/design/ui/wear/guides/styles/typography/apply#arc-styles) text for curved titles
- [Numeral](https://developer.android.com/design/ui/wear/guides/styles/typography/apply#numeral-styles) text for bigger, stylized text

[More on typography for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/typography)

> *Figure: 3 smartwatch screens showing a fitness tracker, a timer, and a calendar notification using Roboto Flex.*
> *Caption: The baseline type scale is optimized for round screens to keep text legible in a compact space*

<a id="watches--foundations"></a>

## Foundations

### Resources

| Type | Resource |
| --- | --- |
| Design | [Get Started with M3 Expressive](https://m3.material.io/get-started) |
| [UI Design for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/design-for-wearables) |  |
| [Figma Design Kits for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/design-kits) |  |
| Implementation | [Android Developers: Wear OS](https://developer.android.com/training/wearables) |
| [Jetpack Compose for Wear OS](https://developer.android.com/training/wearables/compose?version=3) |  |

### Anatomy

#### The watch face

Watch faces display the time, as well as  other information and can provide access to other functions through apps and tiles.

They can also include complications, self-contained details that can show contextual info like heart rate or progress.

Ongoing activities on the watch face show in-progress actions, like a stopwatch countdown or a workout timer.

> *Figure: A watch face with hands showing analog time readout, and complications showing the date in a calendar, heart rate, water consumption, and weather.*
> *Caption: **Complications** are details on the watch face that can be customized for style or function*

> *Figure: A watch face with an entry point for an ongoing exercise activity.*
> *Caption: **1. Ongoing activities**, like timers, media players, or workouts, can be accessed from the watch face*

#### Physical buttons

Wearable devices can have a variety input surfaces, which include physical buttons and controls.

> *Figure: 3 watch faces with indications showing the locations of a rotating side button, system button, and multifuction button.*
> *Caption: 1. Rotating side buttons: Used for volume control, or to scroll through options or lists 2. System buttons: Dedicated to OS functions like powering on and off, and cannot be customized 3. Multifunction buttons: Used by apps for custom actions like starting and stopping a stopwatch*

### Design principles

- Tailor layouts for different screen sizes with [adaptive design](https://developer.android.com/design/ui/wear/guides/foundations/adaptive-design)
- Design for short interactions to conserve battery
- Focus on one or two tasks at a time rather than a full app experience
- Test designs in situations that involve movement to make sure the design is usable at a glance

> *Figure: Calendar screen with date, time of dentist appointment, and more button.*
> *Caption: At-a-glance views allow people to quickly see calendar events*

> *Figure: 3 columns with times, dates, and appointment names cut off.*
> *Caption: Don't create complex and detailed apps such as a calendar grid*

#### Always relevant

Watches are always with people. Consider how to update app content based on context, such as time, place, and activity.

> *Figure: A map search for a garden’s location on a watch and on a phone.*
> *Caption: Navigation on a watch complements the experience on a phone*

#### Works offline

Design for slow connections and offline use, such as exercising and commuting.

> *Figure: 2 watches: 1 with offline music downloads list. 1 with a dialog about no internet connection with dismiss and accept buttons.*
> *Caption: The network state can be communicated through: 1. An offline icon 2. A dialog*

### Interaction patterns

#### Cross-device experiences

Watches are often dependent on connected phones for functionality or complex interactions. In some cases, a watch and a phone are used together to accomplish different parts of the same task.

Consider how experiences can be consistent and complement the strengths of each device.

[More on multidevice development for Android](https://developer.android.com/multi-device-development)

> *Figure: A contact entry shown on a phone and a watch, with options to call or message.*
> *Caption: Consider which actions are appropriate for each device*

#### Always on displays

Watches can have always on displays, which allow ambient content to be shown when the watch isn’t in use.

This are especially helpful for ongoing experiences like a timer or a workout that should remain in view. Because they remain on the screen for long time periods, consider limiting the number of pixels that are illuminated.

[More on always-on apps and system ambient mode in Wear OS](https://developer.android.com/training/wearables/always-on)

> *Figure: A watch face showing progress through a task and the current time.*
> *Caption: Limit the number of illuminated pixels for a display that's always on*

<a id="watches--styles"></a>

## Styles

### Resources

| Type | Resource |
| --- | --- |
| Design | [M3 Expressive on Wear OS](https://developer.android.com/design/ui/wear/guides/get-started) |
| [Typography for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/typography) |  |
| [Color for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/color) |  |
| [Motion for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/apply#shape-motion) |  |
| Implementation | [Android Developers: Wear OS](https://developer.android.com/training/wearables) |
| [Jetpack Compose for Wear OS](https://developer.android.com/training/wearables/compose?version=3) |  |

### Typography

GM3 Expressive adds two type styles specially designed for watches. [More on the type scale for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/typography/type-scale-tokens)

#### Numerals

Numeral text styles display numbers, usually only a few digits at a time. This text can take on more expressive properties at larger display sizes without the accommodations usually required by text that must be localized.

> *Figure: A watch face with an indication for the numeral text style used to show the time.*
> *Caption: 1. Numeral Large*

#### Arc text

Arc text is specially designed for text following a curved path on a round screen, such as page titles, confirmation overlays, or a call to action. It optimizes character spacing for text displayed along a curve at the top or bottom of a round screen.

> *Figure: A close-up of a watch face with arc text showing “check your phone” hugging the bottom bevel of a round screen.*
> *Caption: 1. Arc Large*

### Color

Material for Wear OS provides a custom [color system](https://developer.android.com/design/ui/wear/guides/styles/color/system) to create vibrant experiences and clear visual hierarchy.

#### Build from black

Watches are designed with a black background, instead of the tinted background that phones use.

> *Figure: 2 watch screens showing sleeping app and a number picker.*
> *Caption: Watches use a black background to conserve battery*

#### Color roles

Since watches are used throughout the day, color [tokens](https://m3.material.io/google-material-3/pages/design-tokens/overview "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.") for Wear OS are specifically tailored for dark themes in low-light environments and light themes for daylight environments.

[More on color roles for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/color/roles-tokens)

> *Figure: 3 examples of “Accept” and “Decline” buttons that are legible.*
> *Caption: Buttons with (2) **on primary** on (1) **primary** and (4) **on** **primary container** on (3) **primary container** stay legible as the contrast level changes*

> *Figure: Buttons with (2) primary dim on (1) primary or (4) primary dim on (3) primary container become illegible as contrast levels shift*
> *Caption: Buttons with (2) **primary dim** on (1) **primary** or (4) **primary dim** on (3) **primary container** become illegible as contrast levels shift*

#### Recommended color combinations for Wear OS

Below are some common color pairings that can help establish priority, function, and elevation.

- Use **primary dim** to highlight important elements and **tertiary** to provide standout feedback, such as tap responses
- When the main action isn't clear, use **tertiary** and **primary** for main actions and **secondary container** for complementary actions
- Use **secondary** and **primary container** to show two equally important options or containers, while maintaining contrast

> *Figure: Three buttons, with the center one in Primary and side ones in Primary Dim.*
> *Caption: 1. Primary 2. Primary dim*

> *Figure: A number pad with most keys in Primary Dim and the pressed key in Tertiary.*
> *Caption: 1. Primary dim 2. Tertiary*

> *Figure: Call button in tertiary color, open button in primary color and open on phone button in secondary-container.*
> *Caption: 1. Tertiary 2. Primary 3. Secondary container*

> *Figure: accept button in primary and delete button in primary container.*
> *Caption: 1. Primary 2. Tertiary 3. Primary container*

> *Figure: Plus button in primary color, date button is in tertiary color and appointment summary is in primary container color.*
> *Caption: 1. Primary dim 2. Tertiary dim*

> *Figure: Bicycle button in primary, weight button in tertiary dim.*
> *Caption: 1. Primary 2. Tertiary dim*

### Motion and transitions

Expressive motion makes interactions feel more alive, fluid, and natural. Use transitions give intuitive feedback to show how an app works, such as standard patterns for changes in state or hierarchy.

[More on shape and motion for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/apply#shape-motion)

> *Video: A settings screen scrolling through options.*
> *Caption: Use expressive motion to show items selected*

### Haptics

Haptics are tactile effects used to grab a person’s attention for something important, or add emphasis to an interaction on the screen. You can use haptics to provide responsive feedback to scrolling and selecting items from a list, or controlling volume.

Use system-defined patterns and tokens (when available) to reinforce interaction expectations. Synchronize haptics with UI motion and sound to provide richer feedback.

- Use stronger haptics for key interactions, such as a payment confirmation
- Use subtler haptics for precision interactions, such as scrolling through a list

[More on haptics for Wear OS](https://developer.android.com/develop/ui/views/haptics/haptics-principles)

> *Figure: 2 watch faces with lines indicating haptics for a payment being accepted and scrolling through notifications.*
> *Caption: Use stronger haptics for key interactions and subtler feedback for precision interactions*

<a id="watches--layout"></a>

## Layout

### Resources

| Type | Resource |
| --- | --- |
| Design | [Wear OS common design layouts](https://developer.android.com/design/ui/wear/guides/foundations/common-layouts) |
| [Adaptive layout for Wear OS](https://developer.android.com/design/ui/wear/guides/foundations/adaptive-design) |  |
| [Figma Design Kit for Wear OS Apps](https://www.figma.com/community/file/1506418396052412186) |  |
| [Figma Design Kit for Wear OS Tiles](https://www.figma.com/community/file/1507852095734722321/m3-wear-os-tiles-design-kit?fuid=1348995927136540612) |  |
| Implementation | [Android Developers: Wear OS](https://developer.android.com/training/wearables) |

### Layout principles

> *Figure: A social networking scrolling screen showing Followers, sorting and search.*
> *Caption: **Prioritize content** Place the most important information at the top of the screen.*

> *Figure: An audio interface showing headphones are connected with volume indicator and controls.*
> *Caption: **Limit choices** Reduce the number of actions to prevent decision fatigue. Focus on critical tasks to help people get things done within seconds.*

> *Figure: A dialog confirming device access to call log and contacts.*
> *Caption: **Simplify navigation** Use a clear, shallow hierarchy so people don't get lost in complex menus. Aim to display content and navigation inline.*

### Standard layouts

For scrolling and non-scrolling apps:

- The time is shown on most app screens
- Edge-hugging buttons are used for round screens
- Show an indicator if more content is available on a scrolling apps

Wear OS offers [Figma Design Kits](https://developer.android.com/design/ui/wear/guides/get-started/design-kits) for standard layouts, with components, styles, and variables.

> *Figure: A watch screen showing a social media app and a watch screen showing a timer with element indicators.*
> *Caption: 1. Time text 2. Page title 3. Scroll indicator 4. Action button*

#### Non-scrolling layouts

Non-scrolling layouts are for focused tasks or single-screen interactions where all content fits within the display, such as:

- Media players
- Pickers and switchers
- Fitness tracking screens
- Confirmation dialogs

[More on non-scrolling layouts for Wear OS](https://developer.android.com/design/ui/wear/guides/surfaces/apps/layouts/scrolling)

> *Figure: A non-scrollable timer with current time 9:30, timer set for 00:25:52, and a start button.*
> *Caption: Use non-scrolling layouts for focused tasks like a timer*

#### Scrolling layouts

Scrolling layouts can show content that exceeds the screen height, such as lists or dialogs. These might include:

- Message threads
- Contact lists
- Menu options

[More on scrolling layouts for Wear OS](https://developer.android.com/design/ui/wear/guides/surfaces/apps/layouts/scrolling)

> *Figure: A scrollable layout with current time, search button, 1st follower and avatar on screen, and two followers off screen.*
> *Caption: Lists use scrolling layouts to show additional options*

#### Tiles

Tiles (or widgets) are designed for glanceability. Use them to show timely updates or to help people perform frequent tasks quickly, such as checking progress towards a goal or viewing the weather.

Tiles are accessible with a swipe from the watch face. They have a fixed screen height and don't scroll.

[More on tiles for Wear OS](https://developer.android.com/design/ui/wear/guides/foundations/common-layouts/tiles)

> *Figure: Icon buttons for meditation, running, cycling, and a More button*
> *Caption: Use tiles for quick access to to a few key options*

#### Notifications

Notifications can be expanded to offer more interactions, such as replying to a message, opening a location on a map, or playing a song.

Wear OS provides notification templates for instant messaging and calendar events.

[More on notifications for Wear OS](https://developer.android.com/training/wearables/notifications)

> *Figure: A message notification shown in a drawer with dimmed notifications above and below.*
> *Caption: Notifications should offer easy access to more interactions*

#### Adaptive layout

Adaptive design allows apps to adapt to different screen sizes and device contexts. On Wear OS, this means apps scale and reorganize to maximize the available space on both small and large round displays. [The Material 3 Compose component library](https://developer.android.com/jetpack/androidx/releases/compose-material3?_gl=1*1ntglil*_ga*NzMzMjg1Nzc1LjE3NDg5MTM2NjI.*_ga_QPQ2NRV856*czE3NjQ3MDkwMjUkbzc2JGcxJHQxNzY0NzEwNjAyJGo0MCRsMCRoMA..) has built-in adaptive behavior.

- Design for small screens first: Start by designing for the smallest common screen size
- Use percentages: Define margins and padding using percentages rather than fixed pixel values. This prevents clipping and ensures content remains centered and proportional as the screen size increases.
- Add value on larger screens: Use the extra space on screens larger to show more content, such as additional buttons, text lines, or data visualizations
- Test all font sizes: Font scaling and accessibility settings such as bold text may cause changes in the size of UI elements

[More on adaptive layout for Wear OS](https://developer.android.com/design/ui/wear/guides/foundations/adaptive-design)

> *Figure: 5, 10, and 15 minute alarm buttons plus an edge-hugging more button.*
> *Caption: Design for small screens first, starting with a 192dp size watch*

> *Figure: 5, 10, 15, 20 & 30 minute alarm buttons plus an edge-hugging more button.*
> *Caption: Show more content on devices that are larger than 225dp*

---

<a id="xr-design"></a>

# 14. XR: Design

*Resources and guidance for immersive extended reality (XR) devices*

<a id="xr-design--overview"></a>

## Overview

- Use depth and expanded space to create believable environments
- Map interactions, like gaze and gestures, to real-world expectations
- Group UI elements on floating [spatial panels](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.")
- Design for comfort to minimize motion sickness and physical strain
- Provide feedback through spatial audio, haptics, and visual cues

> *Video: 3 XR apps float in a physical room. The view switches to 1 immersive app.*
> *Caption: In home space, an XR app can run side by side with other apps, with the real world in the background. In full space, the XR app takes center stage with immersive, spatial capabilities.*

### Resources & availability

| **Type** | **Resource** | **Status** |
| --- | --- | --- |
| Design | [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460) (Figma) | Available |
|  | [Android XR immersive design guidelines](https://developer.android.com/design/ui/xr/guides/get-started) | Available |
|  | [Design for AI glasses](https://developer.android.com/design/ui/ai-glasses) | Available |
| Implementation | [Build for Android XR](https://developer.android.com/develop/xr/get-started) | Available |
|  | [Jetpack XR SDK](https://developer.android.com/develop/xr/jetpack-xr-sdk) | Available |
|  | [Material Design for XR API reference](https://developer.android.com/jetpack/androidx/releases/xr-compose-material3) | Available |

### Principles

#### Use familiar patterns

Material components like buttons and menus help people navigate spatial apps with confidence.

> *Figure: A button opens to show a 3D Material menu.*
> *Caption: In XR, a Material menu uses elevation to appear in 3D*

#### Prioritize comfort

Place content in the center of a person’s field of view, and design for different body positions, such as seated, standing, and reclined.

> *Figure: A person sitting in a chair in an immersive XR environment, with lines marking their field of view.*
> *Caption: Positioning content in a person’s field of view keeps the UI visible and minimizes the need for excessive head or body movement*

#### Embrace depth

Use elevation and 3D models to add volume, create a sense of realism, and spatial understanding.

> *Figure: A person stands in front of an XR app with 3 curved panels and a 3D shark.*
> *Caption: 3D models can be viewed from all angles and moved with natural interactions*

#### Design for accessibility

Design apps to work with system-level assistive technologies like screen readers, voice commands, and text resizing. Provide large target sizes, support multimodal inputs, and ensure text is legible against any background.

> *Figure: 1 XR settings icon button with labeled target size and offset. 1 microphone icon button with a visible cursor.*
> *Caption: In XR, icon buttons should have a 56dp target size and 4dp offset*

### Material XR components

The following Material components are adapted for XR:

- [App bars](#xr-components--app-bars)
- [Dialogs](#xr-components--dialogs)
- [Navigation bar](#xr-components--nav-bar)
- [Navigation rail](#xr-components--nav-rail)
- [Toolbars](#xr-components--toolbars)

> *Video: Animation showing a toolbar changing from 2D to 3D.*
> *Caption: A toolbar’s behavior and placement changes from a 2D to a 3D experience*

### XR terms

- [3D models](https://developer.android.com/design/ui/xr/guides/3d-content)
: Digital objects rendered with depth and volume
- [Field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place)
: The area a person can see without turning their head
- [Full space](https://developer.android.com/design/ui/xr/guides/foundations#modes)
: Android XR’s immersive mode that supports spatial components
- [Home space](https://developer.android.com/design/ui/xr/guides/foundations#modes)
: Compatible with mobile and large screen apps, but doesn’t support spatial components
- [Orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters)
: Floating elements that control the content within spatial panels, full space only
- [Passthrough](https://developer.android.com/design/ui/xr/guides/foundations#give-users)
: A blended reality where an XR device displays multiple large apps and the user’s physical environment
- [Spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation )
: Displays a component above an app on the Z-axis
- [Spatial environments](https://developer.android.com/design/ui/xr/guides/environments)
: The 360° 3D virtual worlds people see in an immersive app
- [Spatial panels](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels)
: A container for UI elements, interactive components, and immersive content, full space only

<a id="xr-design--interaction"></a>

## Interaction

XR interactions should be flexible, comfortable, and intuitive. People expect to interact with digital objects just like they do with physical ones.

> *Video: XR Google Maps switches from a floating 2D map to a 3D aerial city view, followed by a hand-gesture navigated restaurant tour.*
> *Caption: A person should be able to switch between hands, eyes, voice, or controllers depending on their posture and preference*

### Natural interactions

Natural interactions like gestures allow people to navigate, select, and move content using their hands. Gestures should be:

- Easy to learn
- Follow familiar patterns, such as press, pinch, and swipe on mobile
- Comfortable to use repeatedly

Support one-handed interactions for essential actions. Don’t require large, repetitive arm movements, as they can cause fatigue.

[More on Android XR gestures](https://developer.android.com/design/ui/xr/guides/foundations#understanding-system)

> *Video: A person uses their hand to hover on and switch between 3 spatial panels.*
> *Caption: A person can select items by pinching with the index finger and thumb*

#### System navigation

People should be able to open a navigation menu anywhere, anytime.

On Android XR, the system-level navigation menu includes:

- Go back: Operates the same as the [back gesture](https://developer.android.com/guide/components/activities/tasks-and-back-stack) on Android phones
- Launcher: Goes to the home screen
- Recents: People can open, close, and switch apps

> *Video: An animated hand moves its palm up, and pinches the index finger and thumb to open the navigation menu.*
> *Caption: A navigation menu should always be available using a simple gesture, so people don’t get lost*

### Multimodal inputs

XR apps should support flexible, multimodal inputs, such as hand and eye tracking, voice, keyboard and mouse, and controllers.

[More on Android XR multimodal inputs](https://developer.android.com/design/ui/xr/guides/foundations#design-multimodal)

#### Hand & eye tracking

Tracking allows people to interact with the virtual world without a controller.

 Hand tracking

- Direct: People can touch, grab, or push virtual objects in arm's reach
- Ray-based: A ray, like a laser pointer, extends from the hand to target distant items, then a pinch selects it

Eye tracking

- Enables gaze and dwell interactions
- Looking at an object triggers a hover state

> *Video: A person uses ray-based hand tracking to move a 3D globe from a table to a credenza. When selected, a highlighted box appears under the globe.*
> *Caption: Distant elements can be moved using hand and eye tracking*

#### Voice, keyboard, mouse, & controller inputs

XR apps should also support voice and physical inputs including:

- Voice for hands-free text entry on virtual keyboards
- Voice commands for common actions like **Open Settings** or **Go back**
- Mouse & keyboard inputs for precision and text-heavy workflows
- Six degrees of freedom (6DoF) controllers for gaming or complex 3D manipulation

### Motion

In XR, motion sickness can happen when visual cues disconnect from the inner ear's sense of balance.

To keep people comfortable:

- Use [standard easing](https://m3.material.io/m3/pages/motion-easing-and-duration/tokens-specs#601d5552-a6e6-4d74-9886-ff8f24b9ec35) and [long duration](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs#48bf653e-46f9-48f5-87e0-eaf8ea3fe716) motion tokens
- Maintain a stable horizon line
- Limit continuous motion. To switch locations, use teleportation or instant jump instead.
- Use tunnel vision or vignetting to reduce the field of view while in motion

> *Video: A person walking in a spatial environment, with a steady visual horizon.*
> *Caption: Limit use of continuous motion. If required, keep the horizon line stable.*

### Feedback

Since virtual objects lack physical resistance, use visual, audio, and sensory feedback to confirm interactions.

#### Visual cues

Use hover icons, focus indicators, ripples, text labels, and elevation changes to show an object’s interaction [state](#interaction-states--overview).

To indicate an item is targeted, use [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation ) or a highlight state.

> *Video: When a person uses hand tracking to target a 3D model, a focus indicator appears.*
> *Caption: Use visual clues to show when a spatial element is hovered, focused, or selected*

#### Spatial audio

Sound emitters can be positioned in 3D space and provide audio confirmation of an action. For example, add a **click** sound when a button is pressed.

> *Video: As sound emits from 1 of 4 spheres, a person looks toward the active sphere.*
> *Caption: Spatial audio can help signify where a person should look or that an action was taken*

#### Haptics

For controllers, allow people to turn vibration on or off to simulate the feel of touching or grabbing an object.

<a id="xr-design--layout"></a>

## Layout

In XR, a layout extends beyond the screen into the physical world. Spatial panels, 3D models, and an immersive environment can be arranged anywhere on an infinite canvas.

Unlike mobile layouts which are constrained by screen edges, XR layouts must account for:

- Depth on the Z-axis
- Viewing distance
- A person's field of view

[More on Android XR layouts](https://developer.android.com/design/ui/xr/guides/spatial-ui)

> *Video: A video of a family plays against an immersive, mountainous background.*
> *Caption: An XR headset display can fully occlude the real world. This allows for complete immersion, with the physical environment replaced by a virtual one.*

### XR layout basics

The fundamental building block of an Android XR app is the spatial panel. Panels serve as containers for UI elements and can be spatially elevated alongside [orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."), 3D models, and environments.

**Note:** Spatial panels are available in [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components.") only. They aren't currently available in [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components.").

#### Spatial panels

In full space, [spatial panels](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.") are flexible canvases that can contain UI elements, media, and spatial video.

They often serve as the anchor for 3D models and orbiters.

> *Video: An XR app with 1 large spatial panel, and 3 orbiters with UI elements and photos.*
> *Caption: Navigation UI can float in orbiters outside of a spatial panel*

##### Size & position

Full space supports panel placement in both passthrough and virtual environments.

By default, spatial panels launch:

- Size: 1024x720dp
- 1.75 meters away from a person
- With 32dp rounded corners

In full space, panels have no minimum size. The maximum panel size is 2560x1800dp.

When people switch from full space to home space, spatial panels usually stay in the same predictable position.

> *Figure: A visualization of a spatial panel 1.75 meters from a person.*
> *Caption: At a 1.75 meter launch distance, a spatial panel's size is 1024x720dp*

> *Figure: A diagram of a person looking at a spatial panel 5 degrees below eye level.*
> *Caption: Place the panel's vertical center 5° below eye level to maximize comfort*

> *Figure: An XR panel in the center 41 degrees of a person’s field of view.*
> *Caption: Place primary content in the center 41° of a person’s field of view*

##### Adaptive design

Spatial panels dynamically scale based on their distance from a person.

Material 3 components use [adaptive design](#layout-overview--adaptive-design) to ensure content automatically scales and reflows to remain legible and comfortable at any distance or angle.

To avoid system UI conflicts, stay within default movement limits:

- Minimum depth: 0.75 meter
- Maximum depth: 5 meters

> *Video: A person uses a 1 arm gesture to make an XR UI larger. The size dynamically scales in relation to the person.*
> *Caption: A person can scale a spatial panel up or down so it's large enough to see clearly, no matter the distance. When they move the panel, Android XR automatically scales its size.*

##### Grouping panels

In [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."), an app can be broken up into multiple spatial panels, arranged in a flat, curved, or arbitrary layout.

> *Figure: 3 spatial panels in a flat, straight line in front of a person.*
> *Caption: Flat layout: Panels are arranged in a straight line. Best for comparing information side by side.*

> *Figure: 3 spatial panels curved around a person.*
> *Caption: Curved layout: Panels curve around the person. Best for immersive media or wide-format dashboards.*

> *Figure: 3 spatial panels, each in a unique position, angle, and size.*
> *Caption: Arbitrary layout: Panels are placed freely in space. Best for multi-tasking.*

#### Orbiters

An [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels.") is a floating element that accompanies a spatial panel.

Use orbiters for navigation UI that needs to stay accessible without obscuring the main content.

Material [XR components](#xr-components--overview) automatically adapt into orbiters.

> *Video: A nav rail appears as an orbiter to the left of an XR email app.*
> *Caption: A navigation rail transforms into an orbiter in XR to give the UI more space*

#### Spatial elevation & depth

Use the Z-axis to create volumetric UI. Unlike 2D elevation which uses shadows, volumetric UI uses actual depth.

- [Spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation) can create hierarchy, bring active elements forward, and push background elements back
- Layering can separate UI layers physically. For example, a scrim can float several centimeters behind a dialog box.

> *Video: A dialog switches from 2D to 3D, using spatial elevation.*
> *Caption: A dialog using spatial elevation in Android XR*

### Behavior

#### Anchoring

In [passthrough](https://developer.android.com/design/ui/xr/guides/foundations#give-users), layouts can interact with the physical world:

- World-locked: Panels stay in a specific spot in the room, like a music player anchored to a table
- Head-locked: Avoid locking UI directly to the person's head view, as it can feel jarring. Instead, use a lazy follow behavior where the UI gently drifts to catch up with the person's movement.

> *Video: A person uses a 1 arm gesture to anchor a spatial panel to a physical desk.*
> *Caption: In passthrough, a spatial panel can be attached to a specific location in the real world, such as a table*

#### Color contrast & dimming

When using standard **surface** [tokens](#design-tokens--overview), panels automatically handle contrast:

- Passthrough: If the physical room is bright, the system dims the background to ensure the UI remains legible
- Virtual environments: Panels adapt to the lighting of the virtual world

[More on XR colors](https://developer.android.com/design/ui/xr/guides/visual-design#colors)

> *Video: An XR video of a family at the dinner table. The dimming setting adjusts from an opaque virtual background to passthrough.*
> *Caption: Use bright, high-contrast colors to ensure the UI stands out against different backgrounds*

<a id="xr-design--accessibility"></a>

## Accessibility

### Use cases

XR presents unique physical constraints. Designing accessible XR products means accounting for different bodies, postures, and sensory abilities.

People should be able to do the following with assistive technology:

- Navigate and interact with spatial content using their preferred input method
- Understand the spatial environment and select interactive elements
- Customize the experience to fit their physical posture and comfort

[More on Android XR accessibility](https://developer.android.com/design/ui/xr/guides/get-started#make-app)

### System-level accessibility

Android XR adapts familiar Android assistive technologies for spatial environments.

To ensure an inclusive experience, design XR apps to work with system-level features like Google's [TalkBack](https://developer.android.com/guide/topics/ui/accessibility/testing) screen reader, voice to text, live captions, [dwell control](https://support.google.com/accessibility/android/answer/7071579), magnification, and color inversion and correction.

[Android XR app quality guidelines](https://developer.android.com/docs/quality-guidelines/android-xr)

### Text accessibility & color contrast

Make sure text and UI are legible in different lighting conditions and environments. For example, in passthrough, the background might be a bright window or a dark room.

- Use a minimum 14dp body font size
- Ensure high contrast between text and background
- Use standard background [color roles](https://m3.material.io/m3/pages/color-roles?s=m3 "Material has 26 standard color roles organized into six groups: primary, secondary, tertiary, error, surface, and outline.") like **surface container**, rather than custom colors, so they dim automatically
- Support light and dark themes

> *Video: 5 container color roles change from light to dark themes.*
> *Caption: Use color roles to dim backgrounds automatically*

### Physical accessibility

To support different mobility levels, provide flexible input methods and positions:

- Actions should be achievable with one hand, voice, or eye control
- Don’t require two-handed gestures
- Design for seated, standing, and reclined positions
- Allow people to recenter and pull UI closer to them

> *Video: A person uses 1 arm to push a spatial panel further out then closer in.*
> *Caption: Offer adjustable input methods and viewing positions*

### Target size

Use large target sizes to make XR interactions precise and accessible.  

Interactive elements should have:

- 56x56dp or larger target
- 48x48dp or larger visual affordance
- 4dp offset

Don’t overlap targets of different elements.

Targets and icons should scale with their parent container or label text.

> *Figure: A gear icon with a 56dp target size and 4dp offset.*
> *Caption: Use 56dp or larger target sizes for interactive elements*

---

<a id="xr-components"></a>

# 15. XR: Components

*Learn how Material 3 Expressive components adapt to extended reality devices*

<a id="xr-components--overview"></a>

## Overview

- Leverage depth and space to create believable environments
- Design for comfort to minimize motion sickness and physical strain
- Map interactions, like gaze and gestures, to real-world expectations
- Group UI elements on floating spatial panels
- Provide feedback through spatial audio, haptics, and visual cues

> *Video: Animation showing a toolbar changing from 2D to 3D.*
> *Caption: A toolbar’s behavior and placement changes from a 2D to a 3D experience*

### Material XR components

The following Material components are adapted for XR:

- [App bars](#xr-components--app-bars)
- [Dialogs](#xr-components--dialogs)
- [Navigation bar](#xr-components--nav-bar)
- [Navigation rail](#xr-components--nav-rail)
- [Toolbars](#xr-components--toolbars)

> *Figure: Side view of an XR dialog showcasing spatial elevation.*
> *Caption: A dialog can be spatially elevated on the Z-axis above spatial panels*

<a id="xr-components--app-bars"></a>

## App bars

**Note:** XR guidelines are primarily intended for designers. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR app bar with custom specs and guidance. See [XR developer documentation](https://developer.android.com/design/ui/xr/guides/foundations) for more details.

### Variants & configurations

There is one app bar [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."). It closely aligns with the [small app bar](https://m3.material.io/components/app-bars "Small app bars display information and actions in compact layouts. They're often used for scrolled views on subpages that require back navigation and multiple actions."). It can be configured to be center-aligned or left-aligned.

> *Figure: Center and left-aligned app bar orbiters.*
> *Caption: 1. Center-aligned app bar 2. Left-aligned app bar*

### Anatomy

> *Figure: Diagrams of app bar orbiters identifying 4 internal elements.*
> *Caption: 1. Container 2. Headline 3. Trailing icons 4. Leading icon*

### Color & elevation

XR uses color to communicate the elevation of UI elements and orbiters. With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the app bar displays above the [spatial panel](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.") on the Z-axis. Elevated app bars can use any of these color options:

> *Figure: 3 versions of app bar elevation color strategy.*
> *Caption: 1. Surface container 2. Surface container high 3. Surface container highest*

### Measurements

> *Figure: Diagrams with measurements and padding for app bar orbiters.*
> *Caption: Measurements and padding for app bar orbiters*

### Usage

An app bar can appear in an [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels.") for a more immersive experience. Currently, this spatial capability is only available in [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."). In [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components."), use a regular app bar on the same plane as the body content to mimic a 2D experience.

> *Video: Animation showing an app bar changing from 2D to 3D.*
> *Caption: An app bar’s behavior and placement changes from a 2D to a 3D experience*

### Behavior

#### Global context

When placed in global context, the orbiter is centered at the top of the app it controls.

It stays anchored to the app during layout or content changes.

This ensures navigation elements are always easy to find and use.

> *Video: An app bar orbiter placed in global context.*
> *Caption: Global app bar orbiters should be centered and anchored to the top of the app*

#### Local context

When placed in local context, the orbiter is centered at the top of the spatial panel it controls.

It repositions in response to layout or content changes.

> *Video: An app bar orbiter placed in local context.*
> *Caption: Local app bar orbiters should be centered and anchored to the top of the panel. However, this is less common, so make sure that it contains actions that only affect its anchored panel.*

#### Additional app bars

In most cases, apps should only have one app bar orbiter, placed in global context.

> *Video: An app switches between 1 and 2 app bar orbiters.*
> *Caption: Limit the use of multiple app bars to rare cases when additional spatialization improves usability*

### Placement

#### Offset & inset positioning

In full space, an app bar orbiter can be positioned:

- Offset 20dp from the spatial panel
- Inset 12dp, overlapping spatial panel without obstructing content

> *Figure: App bar orbiter with offset positioning.*
> *Caption: An app bar orbiter with a 20dp offset creates visual separation from the spatial panel*

> *Figure: App bar orbiter with inset positioning that obstructs content..*
> *Caption: Don’t overlap the app bar orbiter and spatial panel more than 12dp*

#### Horizontal alignment

> *Figure: An app bar orbiter placed within the bounds of its spatial panel.*
> *Caption: Always align the app bar orbiter within the bounds of nearby spatial panels*

> *Figure: An app bar orbiter that extends beyond the width of its spatial panel.*
> *Caption: The app bar orbiter shouldn’t exceed the width of adjacent spatial panels*

#### Spatial panel alignment

By default, app bar orbiters are center-aligned to the spatial panel. Their width and placement can be adjusted to accommodate specific user needs, such as improved ergonomics or [right-to-left (RTL) languages](#layout-bidirectionality-rtl).

> *Video: App bar orbiter alignment options in relation to spatial panels: left, center, and right-aligned.*
> *Caption: App bar orbiters can align to the center, left, or right of the spatial panel*

#### Width boundaries

An app bar orbiter’s width should adjust to stay in a person’s [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place).

This makes crucial navigation elements easy to find.

> *Figure: An app bar orbiter with a width that fits in a person’s field of view.*
> *Caption: Adjust the width of the app bar orbiter to fit in a person’s field of view*

It’s not recommended to increase the width of an app bar orbiter beyond a person’s natural [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place).

This creates a visual imbalance and makes it difficult to find navigation elements.

> *Figure: An app bar orbiter that exceeds the panel’s width and a person’s field of view.*
> *Caption: Avoid expanding the app bar orbiter beyond the adjacent panel’s width and a person’s field of view*

#### Adaptable width

When placed in a local context, an app bar orbiter can expand to the width of its adjacent spatial panel.

Be sure the orbiter stays in a person’s field of view, and test for usability.

> *Video: 2 app bar orbiters with the same width as their adjacent spatial panels.*
> *Caption: Use caution before expanding the app bar’s width to match its spatial panel. The orbiter may not fit in a person’s primary field of view.*

### Accessibility considerations

[XR accessibility](#xr-design--accessibility) guidelines are still evolving. XR app bars should follow applicable Material [app bar accessibility standards](https://m3.material.io/components/app-bars).

<a id="xr-components--dialogs"></a>

## Dialogs

**Note:** XR guidelines are primarily intended for designers. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) introduces spatial capabilities, such as using depth to make dialogs stand out from the background. Currently, [spatial dialogs](https://www.figma.com/community/file/1035203688168086460) are only available in [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."). For [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components."), follow Material’s general [dialog guidance](https://m3.material.io/components/dialogs).

### Color & elevation

XR uses [color roles](https://m3.material.io/m3/pages/color-roles?s=m3 "Material has 26 standard color roles organized into six groups: primary, secondary, tertiary, error, surface, and outline.") to communicate the elevation of UI elements. Dialogs can use two color options: **surface container high** or **surface container highest**.

**Note:** Color and elevation for spatial dialogs aren’t available in Jetpack Compose yet. These need to be customized manually.

> *Figure: 2 spatially elevated dialogs with surface-container-high and surface-container-highest color roles.*
> *Caption: 1. Surface container high 2. Surface container highest*

For effective visual hierarchy, a dialog should be the most prominent element.

Add a scrim behind a dialog to improve its visibility. Scrims prevent other content from being selected until the dialog action is complete.

> *Figure: Dialog with surface-container-highest color and a scrim.*
> *Caption: Make sure a spatial dialog’s color is higher than all other UI elements, and use a scrim*

The dialog should have the highest elevation in the product.

For example, if the dialog is **surface container high**, don’t use **surface container highest** for any other elements.

> *Figure: Dialog with surface-container-high color and no scrim. An orbiter is at a higher elevation than the dialog.*
> *Caption: If a dialog’s color is **surface container high**, don’t use **surface container highest** for any other element*

### Usage

Only use [basic dialogs](https://m3.material.io/components/dialogs#97ac3858-3932-4084-ae8e-73e42b7cb752) in XR. This keeps the required action in the person’s [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place).

> *Figure: Basic dialog in XR.*
> *Caption: A basic dialog elevated above an app in home space*

> *Figure: Full-screen dialog in XR.*
> *Caption: Avoid using full-screen dialogs in XR. Required actions could appear beyond a person’s field of view.*

### Spatial dialogs

In [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."), dialogs can be [elevated spatially](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation "Spatial elevation displays a component above an app on the Z-axis.") via [overrides](https://developer.android.com/develop/xr/jetpack-xr-sdk/material-design#use-enablexrcomponentoverrides). This helps dialogs stand out from their background in XR.

> *Figure: Side view of basic dialog showcasing spatial elevation.*
> *Caption: Side view of a basic dialog with spatial elevation in full space*

### Behavior

#### Effect

The spatial dialog should scale uniformly. It also fades in when appearing, and fades out when disappearing.

The dialog's scrim only fades in and out.

> *Video: A direct view of a spatial dialog appearing and disappearing.*
> *Caption: Front view of a spatial dialog in motion in full space*

#### Movement

When activated, the spatial dialog rises from the app to the highest resting level on the Z-axis.

When the action is complete, it returns to a normal resting level.

The dialog's scrim stays at the app content level at all times.

To prevent motion sickness, use [standard easing](https://m3.material.io/styles/motion/easing-and-duration#601d5552-a6e6-4d74-9886-ff8f24b9ec35) and [long duration](https://m3.material.io/styles/motion/easing-and-duration#48bf653e-46f9-48f5-87e0-eaf8ea3fe716) motion tokens.

> *Video: A spatial dialog elevating on the Z-axis, as seen from a side angle.*
> *Caption: Side view of a spatial dialog in motion in full space*

### Placement

Consider factors like field of view, viewing distance, and possible interactions when deciding where to place dialogs in XR.

A dialog’s placement can be adjusted to accommodate specific needs, such as improved ergonomics or [right-to-left (RTL) languages](#layout-bidirectionality-rtl).

#### Elevation: Highest resting level

Display spatial dialogs at the **highest resting level**. When setting the depth value of the highest resting level, make sure the elevated dialog is at a comfortable viewing distance from the person. [More on spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation)

> *Video: An animated side view of a dialog moving from the lowest to the highest resting level.*
> *Caption: A spatial dialog moves to the highest resting level in full space*

#### Center spatial dialogs in field of view

Spatial dialogs should be centered in a person’s [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place). If the dialog **can’t** track head movements, position it in the center of the app’s content.

If the dialog **can** track head movements, configure it with a lazy follow behavior. This keeps the dialog anchored to the center of a person’s field of view until an action is taken.

> *Video: A dialog follows a person’s head movements, remaining centered in their field of view.*
> *Caption: A dialog in full space stays centered in a person’s field of view*

### Accessibility considerations

[XR accessibility](#xr-design--accessibility) guidelines are still evolving. Spatial dialogs should follow applicable Material [dialog accessibility standards](https://m3.material.io/components/dialogs).

<a id="xr-components--nav-bar"></a>

## Nav bar

**Note:** XR guidelines are primarily intended for designers. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR navigation bar with custom specs and guidance. See [XR developer documentation](http://developer.android.com/design/ui/xr/guides/foundations) for more details.

### Anatomy

> *Figure: Diagram of navigation bar orbiter identifying 7 internal elements of the component.*
> *Caption: 1. Container 2. Icon 3. Active indicator 4. Small badge (optional) 5. Large badge (optional) 6. Large badge label (optional) 7. Label text*

### Color & elevation

On XR, color is used to highlight elevated UI elements and [orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."). With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the navigation bar displays above the [spatial panel](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content."), on the Z-axis. Color communicates elevation on UI elements and orbiters. Elevated nav bars can use any of these color options:

> *Figure: 4 versions of elevation color strategy.*
> *Caption: 1. Surface container 2. Surface container high 3. Surface container highest 4. Tertiary container*

### Measurements

> *Figure: Measurements and padding for navigation bar orbiter.*
> *Caption: Navigation bar orbiter padding and measurements*

### Usage

In [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."), a navigation bar can appear in an [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels.") for a more immersive experience. Currently, spatial capabilities, such as orbiters, are only available in full space. In [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components."), use a regular navigation bar on the same plane as the body content to mimic a 2D experience.

> *Video: Interface showcasing navigation bar behavior and placement when transitioning from a 2D to 3D experience.*
> *Caption: Navigation bar behavior and placement changing when going from a 2D to a 3D experience*

### Behavior

#### Global context

When placed in global context, the navigation bar orbiter is centered at the bottom of the app it controls. It stays anchored to the app during layout or content changes. This ensures navigation elements are easy to find and use.

> *Video: A navigation bar orbiter placed in global context.*
> *Caption: A navigation bar orbiter centered and anchored to the bottom of the app*

#### Local context

When placed in local context, the navigation bar orbiter is centered at the bottom of the spatial panel it controls. It repositions in response to layout or content changes.

> *Video: A navigation bar orbiter placed in local context.*
> *Caption: Use caution before placing a navigation bar in local context. If it contains navigation elements that affect the overall app, a navigation bar orbiter should be placed in global context.*

### Placement

#### Navigation context

The position of the navigation bar orbiter should communicate its navigational context:

- Use **offset positioning** for global actions that affect the overall app experience
- Use **inset positioning** for local actions that are specific to a spatial panel

A navigation bar orbiter can either overlap or be positioned adjacent to spatial panels with a 20dp margin for visual separation.

> *Video: Navigation bar orbiter offset and inset positioning.*
> *Caption: Position the navigation bar orbiter to reflect context: offset for global actions, inset for spatial panel-specific actions*

#### Inset positioning

Don’t obstruct content. To ensure a balanced and uncluttered layout, a navigation bar orbiter should overlap spatial panels by 12dp and no more than half their height.

> *Video: Navigation bar orbiter inset positioning beyond the 12dp recommendation.*
> *Caption: Avoid overlapping an inset a navigation bar orbiter by more than half its height*

#### Horizontal alignment

The navigation bar orbiter placement shouldn't exceed the width of adjacent spatial panels.

> *Video: Nav bar orbiter placement that exceeds the width of its spatial panel.*
> *Caption: The navigation bar orbiter shouldn’t exceed the width of the spatial panel*

#### Spatial panel alignment

A navigation bar orbiter should always be placed at the bottom of a spatial panel and within the immediate field of view (FOV).

Their placement can be adjusted to accommodate specific needs, such as improved ergonomics or [right-to-left (RTL) languages](#layout-bidirectionality-rtl).

Avoid placing the navigation bar orbiter at the top of a spatial panel, as this area is typically reserved for app bar orbiters or other critical UI elements.

> *Video: Nav bar orbiter incorrectly placed above a spatial panel.*
> *Caption: Don't position a navigation bar orbiter at the top of a spatial panel. Position it at the bottom in the field of view to maintain usability and minimize interaction effort.*

### Accessibility considerations

XR navigation bars should follow applicable Material [nav bar accessibility standards](https://m3.material.io/components/navigation-bar). [More on XR accessibility](#xr-design--accessibility)

<a id="xr-components--nav-rail"></a>

## Nav rail

**Note:** XR guidelines are primarily intended for designers. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR navigation rail with custom specs and guidance. See [XR developer documentation](http://developer.android.com/design/ui/xr/guides/foundations) for more details.

### Variants

There are two variants of navigation rail [orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."): the contained FAB and spatialized FAB navigation rails.

> *Figure: Navigation bar orbiters with a contained FAB and a spatialized FAB.*
> *Caption: 1. Contained FAB rail 2. Spatialized FAB rail*

### Anatomy

> *Figure: Diagram of navigation rail orbiter identifying 9 internal elements of the component.*
> *Caption: 1. Container 2. Active indicator 3. Large badge (optional) 4. Badge (optional) 5. Large badge label (optional) 6. Label text 7. Icon 8. Embedded or spatialized FAB (optional) 9. Menu icon (optional)*

### Color & elevation

On XR, color is used to highlight elevated UI elements and orbiters. With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the navigation bar displays above the [spatial panel](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels), on the Z-axis. Color communicates elevation on UI elements and orbiters. Elevated nav rails can use any of these color options:

> *Figure: 4 versions of elevation color strategy.*
> *Caption: 1. Surface container with tertiary FAB 2. Surface container high with tertiary fixed dim FAB 3. Surface container highest with tertiary fixed dim FAB 4. Tertiary container with primary FAB*

### Measurements

> *Figure: Measurements and padding for navigation rail orbiter with contained FAB.*
> *Caption: Navigation rail orbiter padding and measurements with contained FAB*

> *Figure: Measurements and padding for navigation rail orbiter with spatialized FAB.*
> *Caption: Navigation rail orbiter padding and measurements with spatialized FAB*

### Usage

In [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."), a navigation rail can appear in an orbiter for a more immersive experience. Currently, spatial capabilities, such as [orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."), are only available in full space. In [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components."), use a regular navigation rail on the same plane as the body content to mimic a 2D experience.

> *Video: Interface showcasing navigation rail behavior and placement when transitioning from a 2D to 3D experience.*
> *Caption: Navigation rail orbiter behavior and placement changing when going from a 2D to a 3D experience*

### Behavior

#### Global context

Intended for global navigation, a nav rail orbiter should be centered along the left or right edge of the app it controls. It stays anchored to the app during layout or content changes to ensure controls are easy to find.

> *Video: A navigation rail orbiter placed in global context.*
> *Caption: A navigation rail orbiter should be placed in global context, centered and anchored to the left or right of the app*

#### Local context

Don’t place a navigation rail orbiter in local context or [between spatial panels](#xr-components--nav-rail). Local placement can make controls hard to find. Nav rails are designed for app-level navigation, so should only use the global context.

> *Video: A navigation rail orbiter placed in local context.*
> *Caption: Avoid placing a navigation rail orbiter in local context. It can be hard to find if placed between two spatial panels.*

### Placement

#### Navigation context

The position of the navigation rail orbiter should communicate its navigational context:

- Use [offset positioning](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Offset positioning is when orbiters are placed adjacent to spatial panels without overlap.") for global actions that affect the overall app experience
- Use [inset positioning](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Inset positioning is when orbiters overlap with spatial panels.") for local actions that are specific to a spatial panel

A navigation rail orbiter can either overlap or be positioned adjacent to spatial panels with a 20dp margin for visual separation.

> *Video: Navigation rail orbiter offset and inset positioning.*
> *Caption: Position the navigation rail orbiter to reflect context: offset for global actions, inset for spatial panel-specific actions*

#### Inset positioning

Don’t obstruct content. To ensure a balanced and uncluttered layout, a navigation rail orbiter should overlap spatial panels by 12dp and no more than half their width.

> *Video: Nav rail orbiter overlapping content by more than half its width.*
> *Caption: Avoid overlapping an inset navigation rail orbiter by more than half its width*

#### Vertical alignment

A navigation rail orbiter can be aligned to the top, middle, or center of spatialized panels, providing different levels of visual prominence and accessibility.

Align the navigation rail orbiter based on the specific design and user experience goals for the application.

> *Video: Nav rail orbiter positioning moving from the top, to middle, to center of spatialized panels.*
> *Caption: Align the navigation rail orbiter at the top or center of spatialized panels*

The navigation rail orbiter placement shouldn't exceed the height of adjacent spatial panels.

> *Video: A nav rail orbiter positioning above its spatial panel.*
> *Caption: The navigation rail orbiter shouldn’t exceed the height of the spatial panel*

#### Spatial panel alignment

Avoid placing a navigation rail orbiter between spatial panels. This negatively affects the interface structure.

Navigation rail placement can be adjusted to accommodate specific needs, such as improved ergonomics or [right-to-left (RTL) languages](#layout-bidirectionality-rtl).

For layouts that span more than two spatial panels, consider using a [navigation bar orbiter](#xr-components--nav-bar).

> *Video: A nav rail orbiter incorrectly positioned between spatial panels.*
> *Caption: Don't place a navigation rail orbiter between spatial panels*

### Spatialized FAB

There are two variants of navigation rail orbiters with different FAB treatments:

- **Contained FAB rail:** A contained FAB within the rail. This offers a compact and familiar layout.
- **Spatialized FAB rail:** The FAB becomes an orbiter of its own and is placed outside the navigation rail orbiter. Use this for higher emphasis and a distinct spatial effect.

Use the spatialized FAB rail to emphasize key actions and leverage XR hierarchy. Use the contained FAB rail to be more subtle, and align the experience with the baseline navigation bar.

> *Video: Interface showing the difference between a navigation rail orbiter with a contained FAB and spatialized FAB.*
> *Caption: Choose between a navigation rail orbiter with a contained FAB or a spatialized FAB*

To maintain visual association, place the spatialized FAB in close proximity to the navigation rail orbiter. Material recommends a 20dp margin.

The spatialized FAB can be placed above or below the navigation rail orbiter.

> *Video: Spatialized FAB positioned close to the navigation rail orbiter.*
> *Caption: Position the spatialized FAB close to the navigation rail orbiter*

While the spatialized FAB and navigation rail orbiter are typically positioned together, their placement is adaptable.

> *Video: Spatialized FAB positioned with excessive spacing between itself and the navigation rail orbiter.*
> *Caption: Use caution when positioning spatialized FABs. Keep them within the height of adjacent spatial panels*

### Accessibility considerations

[XR accessibility](#xr-design--accessibility) guidelines are still evolving. XR navigation rails should follow applicable Material [nav rail accessibility standards](https://m3.material.io/components/navigation-rail).

<a id="xr-components--toolbars"></a>

## Toolbars

**Note:** XR guidelines are primarily intended for designers. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR toolbar with custom specs and guidance. Read [XR developer documentation](https://developer.android.com/design/ui/xr/guides/foundations) for more details.

### Variants

There is one toolbar [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."). It closely aligns with the [floating toolbar](https://m3.material.io/components/toolbars "Floating toolbars float on top of page content and can provide contextual, dynamic actions."). It can be configured to be horizontal or vertical. [Go to XR toolbar API reference](https://developer.android.com/reference/kotlin/androidx/xr/compose/material3/package-summary#HorizontalFloatingToolbar(kotlin.Boolean,androidx.compose.ui.Modifier,androidx.compose.material3.FloatingToolbarColors,androidx.compose.foundation.layout.PaddingValues,androidx.compose.material3.FloatingToolbarScrollBehavior,kotlin.Function1,kotlin.Function1,kotlin.Function1))

> *Figure: Horizontal and vertical toolbar orbiters.*
> *Caption: 1. Horizontal floating toolbar 2. Vertical floating toolbar*

### Anatomy

> *Figure: 2 elements of a toolbar orbiter: container and placed components.*
> *Caption: 1. Container 2. Placed components*

### Color & elevation

XR uses color to communicate the elevation of UI elements and orbiters. With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the toolbar displays above the [spatial panel](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.") on the Z-axis. Elevated toolbars can use any of these color options:

> *Figure: 4 versions of toolbar elevation color strategy.*
> *Caption: 1. Surface container 2. Surface container high 3. Surface container highest 4. Tertiary container*

### Measurements

> *Figure: Diagram with measurements for toolbar orbiters.*
> *Caption: Measurements for toolbar orbiters*

> *Figure: Diagram with 12dp padding for toolbar orbiters.*
> *Caption: Padding for toolbar orbiters*

### Usage

A toolbar can appear in an [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels.") for a more immersive experience. Currently, this spatial capability is only available in [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."). In [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components."), use a regular toolbar on the same plane as the body content to mimic a 2D experience.

> *Video: Animation showing a toolbar changing from 2D to 3D.*
> *Caption: A toolbar’s behavior and placement changes from a 2D to a 3D experience*

### Behavior

#### Local context (recommended)

When placed in local context, the toolbar orbiter is centered at the bottom of the spatial panel it controls.

It repositions in response to layout or content changes.

> *Video: A toolbar orbiter placed in local context.*
> *Caption: In most cases, toolbars should be placed in local context. The orbiter is centered and anchored to the bottom of the panel it controls.*

#### Global context

When placed in global context, the toolbar orbiter is centered at the bottom of the app.

It stays anchored to the app during layout or content changes.

> *Video: A toolbar orbiter placed in global context.*
> *Caption: In global context, toolbar orbiters are centered and anchored to the bottom of the app. This use case is less common, as toolbars usually contain actions that control a specific panel.*

#### Expand & collapse

Toolbar orbiters with more than five items can expand and collapse to reveal or hide additional content.

When a toolbar orbiter expands, it stays within the bounds of the adjacent spatial panel.

Alternatively, more complex toolbars can be split into multiple toolbars.

> *Video: A spatial panel with a Google document has a toolbar orbiter that expands from 5 to 10 items.*
> *Caption: Toolbar orbiters can expand to reveal additional content, but should stay within the bounds of the adjacent spatial panel*

#### Additional toolbars

In some cases, full space apps can have more than one toolbar orbiter, placed in either global or local context.

> *Video: An app switches between 1 and 2 toolbar orbiters.*
> *Caption: Limit the use of multiple toolbars to rare cases when additional spatialization improves usability*

### Placement

#### Offset & inset positioning

In full space, a toolbar orbiter can be positioned adjacent to or overlap a spatial panel.

> *Figure: Toolbar orbiter with offset positioning.*
> *Caption: The recommended toolbar orbiter position from the spatial panel is: - Offset by 20dp or - Inset by 12dp*

> *Figure: Toolbar orbiter with inset positioning above 12dp that obstructs content on the spatial panel.*
> *Caption: To prevent content obstruction, don’t overlap the toolbar orbiter and spatial panel above 12dp*

#### Horizontal alignment

> *Figure: A horizontal toolbar orbiter placed within the bounds of its spatial panel.*
> *Caption: Always align the toolbar orbiter within the horizontal bounds of nearby spatial panels*

> *Figure: A horizontal toolbar orbiter that extends beyond the width of its spatial panel.*
> *Caption: The toolbar orbiter shouldn’t exceed the width of adjacent spatial panels*

#### Vertical alignment

> *Figure: A vertical toolbar orbiter placed within the bounds of its spatial panel.*
> *Caption: Always align the toolbar orbiter within the vertical bounds of nearby spatial panels*

> *Figure: A vertical toolbar orbiter that extends beyond the height of its spatial panel.*
> *Caption: The toolbar orbiter shouldn’t exceed the height of adjacent spatial panels*

#### Spatial panel alignment

By default, toolbar orbiters are center-aligned to the spatial panel. Their placement can be adjusted to accommodate specific user needs, such as improved ergonomics or [right-to-left (RTL) languages](#layout-bidirectionality-rtl).

> *Figure: Toolbar orbiter alignment options in relation to spatial panels.*
> *Caption: Depending on the configuration (horizontal or vertical) of the toolbar orbiter, it can align to the center, left, right, top, or bottom of a spatial panel*

Avoid placing a vertical toolbar orbiter between spatial panels.

This negatively affects the interface structure and can make it difficult to find.

> *Figure: A vertical toolbar orbiter is placed between 2 spatial panels.*
> *Caption: Don't place a vertical toolbar orbiter between spatial panels*

### Accessibility considerations

[XR accessibility](#xr-design--accessibility) guidelines are still evolving. XR toolbars should follow applicable Material [toolbar accessibility standards](https://m3.material.io/components/toolbars).

---

<a id="design-tokens"></a>

# 16. Design tokens

*Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.*

<a id="design-tokens--overview"></a>

## Overview

- Tokens point to style values like colors, fonts, and measurements
- Use design tokens instead of hardcoded values
- Each token is named for how or where it’s used (for example, **md.comp.fab.primary.container.color** sets the container color for a FAB)
- Even if a token’s end value is changed, its name and use remain the same
- Material Design has three classes of tokens: [reference](#design-tokens--overview), [system](#design-tokens--overview), and [component](#design-tokens--overview)

> *Figure: FAB container color token in a design mock, code, and product*
> *Caption: Using design tokens instead of hardcoded values can streamline the work of building, maintaining, and scaling products with a design system*

### Resources

| Type | Link | Status |
| --- | --- | --- |
| Design | [Design Kit](http://goo.gle/m3-design-kit) (Figma) | Available |
| [Material Theme Builder Figma plugin](https://goo.gle/material-theme-builder-figma) | Available |  |
| Implementation | [Material baseline theme and tokens](https://github.com/material-foundation/material-tokens) (DSP) | Available |

### What’s a design token?

Design tokens are small, reusable design decisions that make up a design system's visual style. Tokens replace static values with self-explanatory names.

A design token consists of 2 things:

1. A code-like name, such as **md.ref.palette.secondary90**
2. An associated value, such as **#E8DEF8**

The token's value can be one of several things: A color, typeface, measurement, or even another token.

> *Figure: Token md.ref.palette.secondary90 with arrow pointing to lilac color swatch #E8DEF8.*
> *Caption: Example of a reference token and its color value*

Design tokens meaningfully connect style choices that would otherwise lack a clear relationship.

For example, if a designer's mock-ups and an engineer's implementation both reference the same token for the “secondary container color,” then they can be confident that the same color is being used in both places. This applies even if the hex value assigned to that token gets updated.

> *Figure: Diagram of FAB indicating system tokens: Secondary for surface color and on secondary for icon color*
> *Caption: Example of tokens assigned to the secondary and on secondary color roles of a FAB’s container and icon, respectively*

### Why are tokens important?

Tokens make it possible for a design system to have a single source of truth – a repository where style choices are recorded and changes can be tracked.

Because tokens are reusable and purpose-driven, they can define system-wide updates to themes and contexts. For example, you can use tokens to systematically apply a high-contrast color palette for improved visibility, or change the typographic scale to ensure that text is legible on a TV screen.

By using tokens for design and implementation, style updates propagate consistently through an entire product or suite of products. They also help designers and engineers "speak the same language,” reducing confusion during handoff from design to implementation.

> *Figure: Diagram of how changing the value of a token cascades from design system into a product area and 3 products*
> *Caption: As design systems evolve, certain values will change. With design tokens, we can track changes and ensure consistency across our products.*

### Deciding if tokens are right for you

##### **Tokens will be most helpful if:**

- You plan to update the design of your product or are building a product from scratch
- Your design system is applied across a suite of products or platforms
- You want to make it easy to maintain or update styles in the future
- You want to get the most out of the Material Design system, including features like dynamic color

##### **Tokens will be less helpful if:**

- You have an existing app using hard-coded values that is unlikely to change in the next year or two
- Your product does not have a design system

### Tokens & Material Design

In the past, Material styles were communicated through guidelines, design files, tools, and platform-specific component libraries.

With design tokens, you can now download, customize, and apply Material styles and integrate them across your design and development process.

Tokens allow decisions to be documented in a platform-agnostic and shareable format.

> *Figure: Diagram of design token connected to design tool and platform code*
> *Caption: Design tokens provide a central repository for design choices, with a variety of integration points for engineers and designers*

On this site, you’ll see tokens listed in interactive modules.

These modules let you quickly look up the default baseline value stored by tokens for color, font, font size, font weight, etc. They also show the relationship between a role, its system token, reference token, and stored pre-set value.

> *Figure: A token module for the color system with 4 color swatches for the primary color set.*
> *Caption: Example of a token module*

You’ll also see tokens in the specs tabs of component articles.

Tokens are first grouped by **state** (enabled, disabled, hover, etc) and then by **element**, which is the part of the component that a token or value applies to, such as the container or label text.

Columns include:

- **Name**
– The component style aspect that the token applies to, such as color or font
- **Token ID** – The token defining the component style aspect
- **Description** – Optional descriptive info
- **Context/value** – The value stored in the token for a given context

> *Figure: A token module for an elevated button organized by state (enabled, disabled, etc), then element (container, label text).*
> *Caption: The diagram and token module for elevated button*

#### How to use token modules

Let's say you need to verify the color role for a filled button's label text.

Navigate to Common buttons > Specs, find the token module for filled buttons, and search for the "label text" tokens under elements.

Copy the color token and paste it in code, or compare it to the color role in Figma.

> *Figure: How to find the label text color token.*
> *Caption: Diagram and token table for filled button label color*

### Parts of a token name

The parts of a token name are separated by periods and proceed from the most general information ("md") to the most specific ("on-secondary").

1. All token names in a design system start with the system name (such as “md” for Material Design)
2. An abbreviation for the token class: “ref” for reference tokens, “sys” for system tokens, and “comp” for component tokens
3. The token ends with descriptive words communicating the token’s role

> *Figure: Diagram of the 3 parts of a design token name: system prefix, token type, and role description*
> *Caption: 1. Communicates design system 2. Communicates token class 3. Communicates token’s purpose*

### Classes of tokens

There are three classes of tokens in Material:

1. Reference tokens
   All available tokens with associated values.
2. System tokens
   Decisions and roles that give the design system its character, from color and typography, to elevation and shape.
3. Component tokens
   The design properties assigned to elements in a component, such as the color of a button icon.

With three classes of tokens, teams can update design decisions globally or apply a change to a single component.

> *Figure: Color value stored in reference token stored in system token, stored in component token, appearing as the container color of a FAB*
> *Caption: A button that receives its container color through a system of three tokens that define scalable color values. The color tokens point to a specific hex value that can easily change without impacting the token syntax.*

#### Reference tokens

These tokens make up all of the style options available in a design system.

They usually point to a static value – such as a color hex code or font size – but can also point to other reference tokens. Reference tokens don't change based on context.

By providing a list of options, reference tokens give your team a starting point of approved colors, typography, measurements, etc.

All reference tokens start with the prefix **ref**.

> *Figure: Token md.ref.palette.secondary90 pointing to #E8DEF8. Toke md.ref.typeface.plain-medium pointing to Roboto Medium*
> *Caption: Color and typography reference tokens and their values*

#### System tokens

These are the decisions that systematize the design language for a specific theme or context.

System tokens define the purpose a reference token serves in the UI.

This is where theming occurs. The system token can point to different reference tokens depending on the context, such as a light or dark theme.

Whenever possible, system tokens should point to reference tokens rather than static values.

All system tokens start with the prefix **sys**.

> *Figure: System token md.sys.color.secondary-container pointing to token md.ref.palette.secondary90 pointing to #E8DEF8. System token md.sys.typescale.label-medium.font pointing to token md.ref.typeface.plain-medium pointing to Roboto Medium*
> *Caption: System tokens, reference tokens, and their values*

#### Component tokens (in development)

These represent the elements required to compose a component, such as containers, label text, icons, states, and their values such as size, shape, color, or elevation.

Whenever possible, component tokens should point to a system or reference token, and not contain hardcoded values such as hex codes.

Not every stylistic choice of a component will be able to be expressed as a token, but whenever a design choice applies to multiple components of similar intent, a token should be used.

All component tokens start with the prefix **comp**.

> *Figure: Extended FAB component tokens for container color and label text pointing to system tokens, pointing to reference tokens, pointing to resolved values*
> *Caption: Component tokens, system tokens, reference tokens, and their values*

### Contexts

Tokens can point to different values depending on a set of conditions. These conditions are called contexts and their resulting values are called contextual values.

Examples of different contexts include: device form factors, dark theme, dense layouts, and right-to-left writing systems.

You can think of a context as a kind of tag. If a token value is tagged with dark theme then it will override the default token value in a dark theme context.

> *Figure: Diagram of system token for background color pointing to different values depending on the theme context*
> *Caption: The same system token for background color can point to different reference tokens depending on the context: Light theme or dark theme*

### How to use tokens

#### Download Material baseline tokens

Material’s baseline theme includes design tokens and default values. [Download the theme](https://github.com/material-foundation/material-tokens) as a Design System Package (DSP) to customize, collaborate on, and use in your own designs and product code. [Learn about the DSP JSON format](https://github.com/AdobeXD/design-system-package-dsp)

#### Use tokens in Figma

To begin, install the [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) Figma plugin from the community page.

##### Generate tokens

1. Open Figma and navigate to: Plugins > Material Theme Builder > Open Plugin
2. Select Get started, this will create material-theme with baseline values by default. Color and text styles will begin populating the right hand design panel. When your tokens are fully generated, your artboard will contain tonal palettes for light and dark color schemes, as well as a default type scale.
3. Your tokens are now represented as [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) that can be used throughout your designs

##### Import tokens via DSP

1. Open Figma and navigate to: Plugins > Material Theme Builder > Open Plugin
2. Open the theme dropdown and select Import DSP
3. Select the token DSP file from your list of files. Color and text styles will begin populating the right hand design panel. When your tokens are fully imported, your artboard will contain tonal palettes for light and dark color schemes, as well as a default type scale.
4. Your tokens are now represented as [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) that can be used throughout your designs

##### Update token values

Using the Material Theme Builder Figma plugin (updates colors only)

1. Open Figma and navigate to: Plugins > Material Theme Builder > Open Plugin
2. With Custom selected, choose colors. Updated color and text styles will begin populating the right hand design panel.
3. Your updated tokens are now represented as [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) that can be used throughout your designs

Using Figma styles

1. In Figma, navigate to the file in which the tokenized style is defined. Shortcut: right click the style in the right hand sidebar and select Go to style definition.
2. In the right hand sidebar, hover over the style you want to update and select the adjust icon when it appears. Or, right click the style in the style picker and select Edit style.
3. Make your changes to the token name, description, properties, etc. using the Edit style panel. Close the panel when finished.

##### Use tokens in product mock-ups

Instead of manually setting the color or typography for elements in a layout, apply the [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) representing your design tokens. This helps ensure that developers will correctly understand and apply your design choices.

##### Use tokens with the Material Design Kit

1. Duplicate the Material Design Kit in Figma
2. Navigate to Plugins > Material Theme Builder > Open plugin
3. With components selected, select swap. This will swap the baseline Material token style values with your own generated token style values.

##### Export tokens

1. Open Figma and navigate to: Plugins > Material Theme Builder > Open Plugin
2. Navigate to the Export tab. Select the format you want to export for (Android, Jetpack Compose, DSP)
3. Name your .zip file and select Save

Your tokens are ready to share!

<a id="design-tokens--how-to-use-tokens"></a>

## How to use tokens

### Download Material baseline tokens

Material Design’s baseline theme includes design tokens and default values. [Download the theme](http://github.com/material-foundation/material-tokens) as a Design System Package (DSP) to customize, collaborate on, and use in your own designs and product code.  [Learn about the DSP JSON format](https://github.com/AdobeXD/design-system-package-dsp)

### Use tokens in Figma

To begin, install the [Material Theme Builder](https://goo.gle/material-theme-builder-figma) Figma plugin from the community page.

#### Generate tokens

1. Open Figma and navigate to: **Plugins** > **Material Theme Builder** > **Open Plugin**
2. Select **Get started**, this will create **material-theme** with baseline values by default. Color and text styles will begin populating the right hand design panel. When your tokens are fully generated, your artboard will contain tonal palettes for light and dark color schemes, as well as a default type scale.
3. Your tokens are now represented as [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) that can be used throughout your designs

#### Update token values

##### Using the Material Theme Builder Figma plugin (updates colors only)

1. Open Figma and navigate to: **Plugins** > **Material Theme Builder** > **Open Plugin**
2. Choose the colors. Updated color and text styles will begin populating the right hand design panel.
3. Your updated tokens are now represented as [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) that can be used throughout your designs

##### Using Figma styles

1. In Figma, navigate to the file in which the tokenized style is defined. Shortcut: right click the style in the right hand sidebar and select **Go to style definition.**
2. In the right hand sidebar, hover over the style you want to update and **select the adjust icon when it appears**. Or, right click the style in the style picker and select **Edit style**.
3. Make your changes to the token name, description, properties, etc. using the **Edit style panel**. Close the panel when finished.

#### Use tokens in product mock-ups

1. Instead of manually setting the color or typography for elements in a layout, apply the [Figma styles](https://help.figma.com/hc/en-us/articles/360039238753-Styles-in-Figma) representing your design tokens. This helps ensure that developers will correctly understand and apply your design choices.

#### Use tokens with the Material Design Kit

1. Duplicate the Material Design Kit in Figma
2. Navigate to **Plugins** > **Material Theme Builder** > **Open plugin**
3. With components selected, **select swap**. This will swap the baseline Material token style values with your own generated token style values.

#### Export tokens

1. Open Figma and navigate to: **Plugins** > **Material Theme Builder** > **Open Plugin**
2. Navigate to the **Export tab**. Select the format you want to export for (Android, Jetpack Compose)
3. Name your .zip file and select **Save**

Your tokens are ready to share!

### Use tokens in VSCode

To begin, install the [Adobe XD extension for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=Adobe.xd&ssr=false#overview). This enables you to directly integrate a DSP file into your product.

#### Import tokens

1. Get the DSP file from your designer or [download the Material baseline theme](https://github.com/material-foundation/material-tokens)
2. Unzip the DSP file
3. Open **VSCode**. Drag the opened DSP folder into the environment window, copying it into your workspace

#### Update token values

1. Navigate to your DSP file, **dsp.json**.
2. Open the Adobe XD extension and select **Tokens** from the menu. This shows you a list of all tokens and token values.
3. Select **Start Editing**
4. Find the token you want to edit and select the **pencil icon** to the right of its card
5. Make any changes to the token type, ID, value, or description
6. Select the checkbox to the right of the token’s card
7. Select **Finish Editing,** which recompiles the tokens
8. Hot refresh your code. You’ll be able to see the updated token reflected in your preview.

##### Learn more about the Adobe XD extension for VSCode

- Video: [The Adobe XD Visual Studio Code Plugin (Crash Course)](https://www.youtube.com/watch?v=5MhfwvlGkfA) by [DesignCourse](https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqbWhsc3dXRUVqM0dVanp1VUNQdUpSNjJ1YUxfQXxBQ3Jtc0ttVWJoMlBEOXhPZHVhdkh3SmFtaTR2dUI3bEhPZjNnR0xRQ1FVbXRXcEdFVEtYVnBqZVBnU2x1ajFZUk90RU9qY3doSmNjWGU5YXdod0xGS3ZxblNfNldGMERmSTNwcG81TVk2bnQybzc2ZnNJRDVsTQ&q=https%3A%2F%2Fdesigncourse.com)
- Playlist: [Adobe XD x VSCODE Pro Tips](https://www.youtube.com/playlist?list=PLCrals-Cpb1YloFnrsgU7PWdvTprLSzD3) by Matt Rae

---

<a id="interaction-gestures"></a>

# 17. Interaction: Gestures

*Gestures are all the ways people interact with UI elements using touch*

- Gestures help people navigate, take action, or transform content
- UI elements should respond to gestures in real time
- Tap, scroll, and swipe are common gestures

## Resources

| Type | Link | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](http://goo.gle/m3-design-kit) | Available |

## Types of gestures

### Tap

People can navigate to destinations and interact with elements through touch.

> *Video: Mobile UI shows a tap on the 1st of 3 news cards. The card opens to show the full article.*
> *Caption: Tapping a card opens an article*

### Double tap

Two quick taps allows people to zoom in and out of content.

> *Video: Mobile UI shows a double tap on a floral photo. The image expands to fill the screen.*
> *Caption: Double tapping on a photo opens it to full screen*

### Long press

People can access additional functionality by pressing on elements for an extended time.

> *Video: A long press on an email reveals a selection checkmark and a container color change.*
> *Caption: Long pressing a list item selects it*

### Scroll and pan

People can slide surfaces vertically, horizontally, or in any direction to move through content.

> *Video: Scrolling a feed.Scrolling up and down in a photo feed.*
> *Caption: Vertical scrolling reveals more content*

### Swipe

People can navigate horizontally to:

- Switch between peer views like tabs
- Complete actions

> *Video: A swipe right on an email reveals a favorites icon.*
> *Caption: Swiping a list item can reveal additional actions*

### Predictive back

On Android, a person can swipe left or right on certain components as a way to navigate to a previous destination. This gesture is called [predictive back](https://github.com/material-components/material-components-android/blob/master/docs/foundations/PredictiveBack.md).

Before completing the swipe, the person can decide to continue to the previous view or stay in the current view.

Compatible components are:

- [Bottom sheet](https://m3.material.io/components/bottom-sheets "Bottom sheets show secondary content anchored to the bottom of the screen.")
- [Navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.")
- [Navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.")
- [Search bar](https://m3.material.io/components/search "The search bar is a persistent and prominent search field at the top of the screen.")
- [Side sheet](https://m3.material.io/components/side-sheets "Side sheets show secondary content anchored to the side of the screen.")

> *Video: Back swipe on a bottom sheet takes s person back to the previous screen of a photo feed.*
> *Caption: A predictive back swipe on a bottom sheet goes back to the previous screen*

### Drag

People can move elements around and slide surfaces in and out of view.

> *Video: A person drags the second email in a mobile inbox to the third position and back to the second position.*
> *Caption: A list can be reordered by dragging a list item*

### Pick up and move

A long press and drag allows people to reorder content.

> *Video: Picking up and moving a calendar event to a new time.*
> *Caption: A calendar event can be picked up and moved to a new time*

### Pinch

People can scale surfaces to navigate between screens.

> *Video: Dragging two points apart opens photo to full screen, dragging them towards each other collapses the photo.*
> *Caption: A photo can be pinched outward to a full screen view*

### Compound gestures

Users can fluidly transition between various gestures, like panning and pinching in a map view.

> *Video: Pan gesture moves map, then pinch gesture is used to zoom out then in.*
> *Caption: A map UI can be navigated through a combination of pan and pinch*

---

<a id="interaction-inputs"></a>

# 18. Interaction: Inputs

*Inputs are devices that provide interactive control of an app. Common inputs include a mouse, keyboard, or touchpad.*

- Design for touch, keyboard, and mouse interactions
- Embrace multiple input methods and gestures within your app

> *Figure: Editing interface on a large screen device. The selected text is highlighted and the text cursor is visible.*
> *Caption: Designing for inputs allows people to use the inputs they prefer, like a mouse to highlight text on a tablet*

## External inputs for devices

People can use external inputs like a mouse, keyboard, or stylus with their phone, tablet, foldable, TV, laptop, or desktop computer. When someone connects an external input to their device, they expect it to behave in familiar and useful ways. Designing for different input methods can make a product more usable and accessible on all screen sizes.

### Common features of external inputs

#### **Mouse**

- Left and right click
- Mouse wheel
- Extra buttons

#### **Trackpad**

- Left and right click
- Gestures
- Haptics

#### **Physical keyboard**

- Replaces virtual keyboard
- Media keys
- Modifier keys

> *Figure: Image of a mouse.*

> *Figure: Image of a laptop keyboard and trackpad.*

> *Figure: Image of a keyboard.*

### Input device behaviors

Depending on the input device, designers and developers can implement behaviors that meet standard conventions and user expectations.

| Input device action | Anticipated behavior |
| --- | --- |
| Mouse and trackpad movement | Show a mouse cursor on the screen |
| Primary click | Treat mouse clicks differently than touch events |
| Secondary click | Activate context menus |
| Hover | Change component states |
| Highlight | Allow text to be selected by the mouse cursor |
| Mouse wheel and trackpad two finger drag | Scroll list vertically and horizontally |
| Trackpad pinch | Zoom an element or page |
| Physical keyboard | Hide and show on screen keyboard |

## Mouse and cursor interactions

When an external mouse input device is used, a mouse cursor should be shown, regardless of the device type.

A mouse may be connected to tablets, laptops, phones, foldables, and more. On some devices, it's possible to use an external input device simultaneously with touch input.

On devices that don't specifically recognize mouse or stylus input, the mouse is treated as touch input.

### Primary click

A mouse click or stylus tap should demonstrate the same feedback as touch input. One example of this is showing the ripple for a pressed state.

> *Figure: A view of a display with a visible mouse cursor.*
> *Caption: A visible mouse cursor is seen when the external input is connected*

### Secondary click

#### Context menus

A secondary click (whether using a single button or two fingers on a trackpad) should activate a context menu. The context menu shows additional options for the object that's clicked. See [menus](https://m3.material.io/components/menus) for more usage and guidelines.

> *Figure: A context menu pop up from a link with the options: Open link in new window, Save link as, Copy link location, and Inspect.*
> *Caption: The context menu should appear when right clicking with a mouse or trackpad*

### Hover

When using a mouse cursor, help users discover interactive objects by enabling visual changes. When the mouse rests on an interactive element, the hover state is a valuable cue for interaction. See [states](#interaction-states) for styles and guidelines.

Hovering with a cursor (or stylus) should also invoke tooltips when applicable. See [tooltips](https://m3.material.io/components/tooltips) for guidance.

> *Figure: Icon button, floating action button, and menu items in their hovered and not hovered states.*
> *Caption: 1. Components without a hover state 2. Components with a hover state change applied*

### Cursors

Cursors appear when using external input devices like a mouse or trackpad. The cursor can change to communicate more information about interactive elements.

#### Pointer

By default, external input control should be rendered as a pointer.

> *Figure: A cursor rendered as a pointer.*
> *Caption: 1. A pointer provides a visible indicator for input controls*

#### Hand

The cursor should appear as a hand to indicate links or linked images.

> *Figure: A link cursor (hand) shown when hovering over a linked image.*
> *Caption: 1. The hand cursor is used for links and clickable images*

#### Resize arrows

The cursor should change to resize arrows on the boundaries of resizable elements.

> *Figure: A cursor at the edge of the screen as resize arrows.*
> *Caption: 1. Resize arrows indicate an element can be resized*

#### I-beam

The cursor should appear as an I-beam when hovering on text. When manipulating editable text, the following interactions apply:

- Single click places the cursor
- Double click selects a word
- Triple click selects a paragraph
- Single click deselects text and repositions the cursor

> *Figure: I-beam cursor hovering over selectable text.*
> *Caption: 1. An I-beam cursor indicates selectable text*

### Text selection

When selecting text using a mouse, trackpad, or stylus:

- Highlight the selected area using a single color
- Don’t show touch controls next to the highlighted area

> *Figure: Highlighted text in a single color.*
> *Caption: 1. Selected text shows a visible highlight*

### Text selection with touch control

When interacting using touch, always show touch controls, even if other inputs are connected.

When using a mouse, trackpad, or stylus, show the I-beam and context menu, even if it's a touch device.

> *Figure: Touch controls are produced on selected text, with mouse and trackpad detected.*
> *Caption: When using a touchscreen to select text, show touch controls*

> *Figure: Selected text with a context menu, with mouse and trackpad detected.*
> *Caption: When using a mouse, trackpad, or stylus to select text, use the right-click context menu*

### Stylus input

When using a stylus, cursors are usually not necessary, unless they communicate tool properties such as brush size or shape.

> *Figure: A cursor rendered as a circle.*
> *Caption: 1. The circle cursor indicates the selected stylus tool and size*

## Mouse wheel and trackpad gestures

When an external mouse or touchpad is used, the mouse wheel and trackpad gesture allow more actions.

### Vertical scroll

When a cursor is positioned on a list, the mouse wheel and two-finger touchpad gesture should allow vertical scrolling of the list.

> *Video: Stationary cursor over a scrolling field controlled by a mouse wheel or trackpad.*
> *Caption: Scrolling a vertical list using the mouse wheel or trackpad gestures. Note that only the detail panel under the cursor scrolls.*

### Touch scroll & mouse text selection

Upon touch and drag gesture, the text area will scroll. With a mouse interaction, dragging in a text area will select the text.

> *Video: Animation of a swipe gesture to scroll the screen.*
> *Caption: On a touch screen, dragging upward scrolls the field down*

> *Video: Animation showing a dragging gesture with a mouse to select text and image.*
> *Caption: When using a mouse, dragging upward selects text and images*

### Horizontal scroll

Mouse users should be able to scroll with a mouse wheel to navigate horizontally scrolling fields. Trackpad users should be able to scroll using a two-finger horizontal gesture.

> *Video: A news feed of horizontally scrolling cards.*
> *Caption: Carousels can scroll horizontally using a scroll wheel or trackpad*

## Physical keyboard

When a physical keyboard is connected to a device, either externally or as a built-in laptop keyboard, users should be able to perform any actions that the virtual keyboard provides, and more.

### Show and hide virtual keyboard

A virtual keyboard should appear or hide in response to the presence of a physical keyboard.

> *Figure: Text being entered into a field with no on-screen keyboard displayed.*
> *Caption: When a physical keyboard is attached, hide the virtual keyboard*

> *Figure: Text being entered into a field with an on-screen keyboard.*
> *Caption: When a physical keyboard is removed, show the virtual keyboard*

### Common keyboard interactions

#### Enter key

People typically expect the **E****nter** key on a physical keyboard to be enabled by developers to allow a common function like sending a message.

> *Video: A message being typed into a chat, and sent using the Enter key.*
> *Caption: The**Enter** key typically triggers actions like sending a message*

#### Spacebar control

People typically expect the **Spacebar** (or available media keys) to be enabled to play and pause music or video.

> *Video: A video being paused and resumed by pressing the Spacebar.*
> *Caption: Pressing **Space** usually pauses and plays media*

#### Tab focus

When keyboard users navigate a page using **Tab**, the focus on interactive items must follow a logical order. On most pages, that means left to right, top to bottom.

When focused from a keyboard or other input device, the focus state includes a ring-like keyboard focus indicator.

> *Figure: Tab focus is on “small,” which is one of four size options for sweatshirts at an online store.*
> *Caption: Tab focus includes a visible keyboard focus indicator*

> *Figure: Tab focus is on “medium,” which is one of four size options for sweatshirts at an online store.*
> *Caption: The focus state moves elements as the user presses **Tab** on their keyboard*

#### Escape key

People typically expect the **Escape** key on a physical keyboard to dismiss elements, remove focus, or clear selections.

> *Video: Escape key dismisses menu.*
> *Caption: The **Escape** key should dismiss any visible modal elements like menus, dialogs, or bottom sheets*

> *Video: Escape key removes focus indicator from icon.*
> *Caption: The **Escape** key should remove any visible focus indicators and set the focus order to 0*

> *Video: Escape key dismisses text cursor and leaves text itself unchanged.*
> *Caption: The **Escape** key should remove the text cursor when typing, but should not remove already-typed text*

---

<a id="interaction-selection"></a>

# 19. Interaction: Selection

*Selection is how people interact with UI elements or choose which items to act on*

- Selection is shown through changes to surface color or other visible elements
- An entire component can be selected, or just certain parts in a component
- Selection can be performed via tap, cursor, keyboard, or voice

## Resources

| Type | Link | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](http://goo.gle/m3-design-kit) | Available |

## Selection indicators

Selections are displayed using a check mark icon, a checkbox component, a change in surface color, or a combination.

Selections are inherited by the following components:

- Cards
- Checkboxes
- Chips
- Data tables
- Icon buttons
- List items
- Menu items
- Pickers
- Radio buttons
- Segmented buttons
- Sliders
- Switch

> *Figure: Seven types of selected components.*
> *Caption: Selected components: 1. Segmented buttons 2. Chips 3. List items 4. Checkboxes 5. Radio buttons 6. Switch 7. Slider*

The following components use an active indicator to represent which item is currently selected:

- Navigation bar
- Navigation drawer
- Navigation rail
- Tabs

The color and shape of the active indicator varies between components. In these components, only one item should be selected at a time.

> *Figure: Tabs and navigation drawer with one destination item selected. Selection is identified with an active indicator.*
> *Caption: Selected components with active indicators: 1. Tab 2. Navigation drawer*

## Types of selection

### Touch

On touch devices, select items using:

- Long press touch or two-finger touch
- Selection shortcut, if available, such as tapping an avatar

> *Video: Touch used to select 3 list items one after another.*
> *Caption: Items in a list selected via touch*

### Entering and exiting selection mode

To select an item and enter selection mode, long press the item or use a shortcut, such as tapping the item’s avatar. To select additional items, tap each of them.

To exit a selection mode, tap each selected item until they’re unselected, or tap an action on the toolbar.

> *Video: List items are tapped to select and unselect them.*
> *Caption: Entering and exiting selection mode*

### Larger selections

To select multiple items simultaneously, long press and drag across items. Don’t use this gesture combination if it is already in use to pick up and move items, like cards.

> *Video: Long press and drag used to select multiple images in a photo feed.*
> *Caption: **Long press** and **drag** can be used together to select items in batches*

> *Video: Long press and drag combination used to move cards, but can’t be used to batch select items while in use.*
> *Caption: If the **long press** and **drag** combination is already in use to pick up and move components, like cards, then the combined gesture can’t also be used for selecting items in batches*

### Click

On desktop, checkboxes are always visible when selection is the primary activity. When selection is secondary, checkboxes (or other indicators) are displayed:

- As a single checkbox for that item on hover
- For all items after one item is selected

To make a selection, hover over an item to reveal a checkbox. The checkbox can then be clicked.

> *Video: Checkboxes being selected and unselected.*
> *Caption: Checkboxes are visible by default in this table because selection is a primary activity*

---

<a id="interaction-states"></a>

# 20. Interaction states

*States show the interaction status of a component or UI element*

<a id="interaction-states--overview"></a>

## Overview

- States have two visual indicators to ensure accessibility
- States can be combined, such as selection and hover
- Apply states consistently across components

### Resources

| Type | Link | Status |
| --- | --- | --- |
| Design | [Design Kit](http://goo.gle/m3-design-kit) | Available |

1. [Enabled](#interaction-states)
An enabled state communicates an interactive component or element.

2. [Disabled](#interaction-states)
A disabled state communicates an inoperable component or element.

> *Figure: Enabled button has a strong contrast between container and text.*
> *Caption: Enabled button*

> *Figure: Disabled button has low contrast grey text on grey container.*
> *Caption: Disabled button*

3. [Hover](#interaction-states)
A hover state communicates when a user has placed a cursor above an interactive element.

4. [Focused](#interaction-states)
A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.

> *Figure: Cursor positioned over a button.*
> *Caption: Hovered button*

> *Figure: The focused button has a strong contrast between container and text.*
> *Caption: Focused button*

5. [Pressed](#interaction-states)
A pressed state communicates a user tap.

6. [Dragged](#interaction-states)
A dragged state communicates when a user presses and moves an element.

> *Figure: The pressed button has a strong contrast between container and text.*
> *Caption: Pressed button*

> *Figure: Dragged chip*

<a id="interaction-states--state-layers"></a>

## State layers

### State layers

A state layer is a semi-transparent covering on an element that indicates its state. State layers provide a systematic approach to visualizing states by using opacity. A layer can be applied to an entire element or in a circular shape and only one state layer can be applied at a given time.

To transition from an enabled style to a stateful style requires the addition of a state layer.

The state layer is an overlay with a fixed opacity for each state and uses the same color as the content.

For example, if the enabled style uses the **secondary container** color for the container and **on secondary container** for content, the state layer will be an overlay using the **on secondary container** color.

If the enabled style uses the **surface** color for the container and the **primary** color role for content, then the state layer will be an overlay using the **primary** color.

> *Figure: State layer sandwiched between the container and content.*
> *Caption: 1. Container 2. State layer 3. Content*

The size of state layers is 40dp while the interactive target size is 48dp.

> *Figure: Interaction target is larger than the state layer.*
> *Caption: 1. State layer 2. Interactive target*

#### On colors

By default, a component’s state layer color is derived from the color of its content, either the color of an icon or label text if no icon is present.

An [on color](https://m3.material.io/styles/color/roles#19e75989-7485-4f5b-a769-940c4e4364bc) is a color role used by the content. Each container color has its own corresponding on color.

For example, if a container color is **secondary container**, the content will use the **on secondary container** color role.

> *Figure: State layer sandwiched between the content and container.*
> *Caption: Order of surface layers shows the state layer (2) between the container (1) and content (3) layers*

#### State layer tokens & values

The state layer uses a fixed percentage for the opacity for each state. A state layer uses the color used by content (usually the [on color](https://m3.material.io/styles/color/roles#19e75989-7485-4f5b-a769-940c4e4364bc)) and the percentage opacity for its respective state.

> *Figure: The opacity values of four overlay states.*
> *Caption: Four overlay states and their values: 1. Hover +8% opacity 2. Focus +10% opacity 3. Press +10% opacity 4. Drag +16% opacity*

> *Interactive token table on the live site (token set: State opacities)*

#### Activated states

Unlike hover, focus, pressed, and dragged states that use state layers, the container and content of activated components change color directly.

Activated components use the **secondary container** color for the component container and change the content color to **on secondary container**.

> *Figure: Activated flights container with color changed compared to containers for hotels, and restaurants both not in activated state.*
> *Caption: Activated state*

<a id="interaction-states--applying-states"></a>

## Applying states

### Enabled

An enabled state communicates an interactive component or element. Enabled states use the default styling for each interactive component.

> *Figure: Enabled state of 4 components.*
> *Caption: Enabled states for: 1. Button 2. FAB 3. Switch 4. Text field*

### Disabled

A disabled state communicates when a component or element isn’t interactive. This state is visually communicated through color changes and reduced elevation.

**Disabled states don't need to meet Material's contrast requirements.**

> *Figure: Low opacity solitary button labeled disabled, indicates a disabled/inoperable state.*
> *Caption: Disabled button*

Disabled states **are** inherited by action, selection, and input components:

- Buttons
- Cards
- Checkboxes
- Chips
- List items
- Radio buttons
- Switches
- Text fields

> *Figure: Inoperable state of 4 components.*
> *Caption: Disabled states for: 1. Checkbox 2. Icon button 3. Radio button 4. Segmented button*

Disabled states **aren't** inherited by communication, containment, navigation, and some actions components:

- App bars
- Badges
- Dialogs
- Floating action buttons (FABs)
- Menus
- Navigation bar, drawer, and rail
- Sheets
- Tabs
- Tooltips

> *Figure: Screen erroneously showing edit FAB in inoperable state, though the edit function is unavailable.*
> *Caption: If the action represented in the FAB is unavailable, the FAB shouldn't appear*

#### Behavior

Disabled components can’t be focused, dragged, or pressed, and they don’t change state when tapped or hovered over.

> *Video: A cursor moves over and clicks on an disabled/inoperable button and the button doesn’t change.*
> *Caption: A disabled button doesn’t inherit hover or other state layers*

There can be any number of disabled states in a layout.

> *Figure: Disabled components on a screen.*
> *Caption: 1. Disabled redo icon button 2. Disabled checklist icon button*

### Hover

Hover states are initiated by the user pausing over an interactive element using a cursor.

The lower-emphasis surface overlay for hover states can be applied to the entire component, elements within a component, or as a circular shape over part of the component.

> *Figure: Cursor moves toward button which reads “enabled” and when the cursor touches the button text changes to “hovered.”*
> *Caption: Hovered button*

Hover states **are** inherited by action, selection, and input components:

- Buttons
- Cards
- Checkbox
- Chips
- Date and time pickers
- List items
- Slider
- Switch
- Text fields

> *Figure: Hover state of 4 components.*
> *Caption: Hovered states for: 1. FAB 2. Icon button 3. Chip 4. Segmented buttons*

Hover states **aren’t** inherited by communication, containment, or navigation components:

- App bars
- Badges
- Dialogs
- Menus
- Navigation bar, drawer, and rail
- Sheets
- Tabs

> *Figure: Mobile screen with the whole app bar wrongly in hover state.*
> *Caption: The individual components that are actionable within the app bar inherit hover states, not the whole app bar*

#### Behavior

Hover states are initiated by the user pausing over an interactive element using a cursor.

> *Video: Button’s text“Enabled” changes to“Hovered” when cursor moves over the button.*
> *Caption: Hover states appear and disappear using a low-emphasis animated fade*

Hover states can be combined with focused, activated, selected, or pressed states.

> *Video: Filter chip text matches state as it's unselected, hovered, and selected by a cursor.*
> *Caption: A selected filter chip in both selected and hover states*

There can only be one hover state at a time in a layout.

> *Video: Hover state moves from one card to another with cursor movement.*
> *Caption: Hover state can only be on one element at a time based on cursor position*

### Focused

A focused state communicates when a user has highlighted an element using a keyboard or voice. Focus states apply to all interactive components.

The higher-emphasis surface overlay for focused states can be applied to the entire component, elements within a component, or as a circular shape over part of the component.

> *Figure: A button in focused state.*
> *Caption: Focused button*

Focus states **are** inherited by action, selection, and input components:

- Buttons
- Cards
- Checkbox
- Chips
- Date and time pickers
- List items
- Selection controls
- Text fields

> *Figure: Focus state of 4 components.*
> *Caption: Focused states for: 1. FAB 2. Icon button 3. Chip 4. Segmented buttons*

Focus states **aren’t** inherited by most communication, containment, or navigation components:

- App bars
- Badges
- Banner
- Card
- Dialogs
- Navigation bar, drawer, and rail
- Sheets

> *Figure: Mobile screen showing entire app bar in focus state, which is an error.*
> *Caption: The individual components that are actionable within the app bar inherit focus states, not the whole app bar*

#### Keyboard focus indicator

Many people use the **Tab** key or other shortcut to navigate the interactive elements of a web page, like links, buttons, and chips.

When an element is tabbed to, it appears in its focused state with a ring-like **keyboard focus indicator**. This indicator helps web users know where they are on the page.

While focused, an element can be acted on with the keyboard.

> *Figure: A single filled button in focused state, displaying the keyboard focus indicator.*
> *Caption: Keyboard focus indicator for a filled button*

#### Behavior

Focus states are initiated by the user by pressing the **Tab** key on the keyboard (or equivalent).

Focus states can be represented in combination with hover, activated, or selected states.

> *Figure: A single filter chip simultaneously in selected state and focus state.*
> *Caption: A selected filter chip in both selected and focused states*

There can only be one focus state at a time in a layout.

> *Video: Cursor moving from one card in focus state to another card moves the focus state to the second card.*
> *Caption: A focus state applied to one card at a time*

### Activated

Activated states indicate which item from a set of options is currently being viewed. They are initiated either by default or user choice, using input methods such as a tap, cursor, keyboard, or voice input.

Activated states are higher emphasis and signified by an overlay, color change, or other visual treatments applied to elements or segments within a component.

> *Figure: The activated tab has a different color and shape than the enabled tabs.*
> *Caption: Activated tab*

An activated state differs from a selected state because it communicates a highlighted destination.

Activation states **are** inherited by items within some navigation components:

✓ Navigation bar, drawer, and rail
✓ Tabs

> *Figure: The tab and navigation drawer are both in activated states.*
> *Caption: Tab (1) and navigation drawer (2) with activated states*

Activation states **aren’t** inherited by action, communication, containment, selection, or input components:

✗ App bars
✗ Badges
✗ Buttons
✗ Checkbox
✗ Chips
✗ Dialogs
✗ Sheets
✗ Sliders
✗ Switch
✗ Text fields

> *Figure: Activated state applied to a button in error.*
> *Caption: Activated states are applied to navigational components, like tab items, to indicate a destination, not action components, like a button*

#### Behavior

Activated states can be represented in combination with hover and focus states.

> *Video: A cursor hovers over unselected button in a hovered state. On a click it switches to active state.*
> *Caption: Activated states appear in user-initiated order*

Activated states can be represented in combination with hover and focus states.

> *Figure: Screen showing inbox in focus and activated states.*
> *Caption: Activated states can be represented in combination with hover and focus*

Within a single set of options, only one activated state may be present at a time.

> *Figure: Email settings navigation list “inbox”is activated. The selection components has one activated state as well.*
> *Caption: This activated navigational list differs from the selection components in the same layout*

### Pressed

A pressed state communicates a user-initiated tap or click via cursor, keyboard, or voice input. This state applies to all interactive components.

Pressed states trigger a change in composition and should be high-emphasis.

A ripple overlay signifies a pressed state. It can be applied to an entire component or elements within a component, or as a circular shape over part of the component.

> *Figure: Button using a ripple overlay to signify it’s in a pressed state.*
> *Caption: Pressed button*

Some components, such as buttons or cards, can inherit elevation to signify a pressed state.

> *Figure: Button using elevation to signify it’s in a pressed state.*
> *Caption: Pressed button with elevation*

Pressed states **are** inherited by action, selection, and some containment components:

- Buttons
- Cards
- Checkbox
- Chips
- List items
- Text fields

> *Figure: Four components shown in pressed state.*
> *Caption: Pressed states for: 1. FAB 2. Icon button 3. Chip 4. Segmented button*

Pressed states **aren’t** inherited by communication, navigation, or some containment components:

- App bars
- Badges
- Bottom navigation
- Dialogs
- Menus
- Sheets
- Tabs

> *Figure: Mobile screen showing entire app bar in pressed state is an error.*
> *Caption: The individual components that are actionable within the app bar inherit pressed states, not the whole app bar*

#### Behavior

Pressed states are initiated by user keyboard or voice input on an interactive element.

> *Video: Enabled state activated to pressed state.*
> *Caption: Activated states appear in user-initiated order*

Pressed states can be combined with hovered, focused, activated, or selected states.

> *Video: Hovered state activated to a pressed state.*
> *Caption: Activated states can be represented in combination with hover and focus*

There may only be a single pressed state at a time in a layout.

> *Video: Pressed state on one card at a time.*
> *Caption: A pressed state applied to one card at a time*

### Dragged

A dragged state occurs when a user presses and moves an element or component. Dragged states should be low emphasis, to avoid distracting users from their task.

Dragged states use a lower emphasis overlay. It can be applied to the entire component or to elements within a component.

Some components, such as list items, chips, or cards, can inherit elevation to signify a dragged state.

> *Figure: List item shown in dragged state.*
> *Caption: Dragged list item*

Dragged states **are** inherited by some containment and selection components:

- Cards
- Chips
- List items
- Sliders

> *Figure: A chip and a card both shown in dragged state.*
> *Caption: Dragged states for: 1. Chip 2. Card*

Dragged states **aren’t** inherited by action, communication, navigation, or some containment components:

- App bars
- Badges
- Buttons
- Dialogs
- Menus
- Navigation bar, drawer, and rail

> *Figure: Mobile screen with app bar in dragged state is an error.*
> *Caption: Components like an app bar that require consistent placement should not inherit dragged states*

#### Behavior

Dragged states are initiated when users touch and hold elements, using an input method such as a tap or click.

> *Video: Going through the states of a draggable list item: enabled, hovered, dragged.*
> *Caption: A list item in a dragged state*

There may only be a single dragged state at a time within a layout.

> *Video: Cursor dragging cards one at a time.*
> *Caption: Dragged state applied to one card at a time*

---

<a id="layout-overview"></a>

# 21. Layout: Overview

*Layout is the visual and strategic arrangement of elements on a screen*

<a id="layout-overview--overview"></a>

## Overview

- Use layout to organize all elements in a screen, signal hierarchy, and draw attention to key actions
- Adapt layouts to compact, medium, expanded, large, and extra-large [breakpoints](#layout-breakpoints) (previously window size classes)
- Build from an established [canonical layout example](#layout-canonical-examples)
- Design for [bidirectionality](#layout-bidirectionality-rtl) to support both left-to-right (LTR) and right-to-left (RTL) languages
- Apply consistent arrangement, sizing, and spacing to create a functional layout structure
- Material layout guidance is implemented on Android and applies to web

> *Figure: 7 elements of layout.*
> *Caption: 1. Column 2. Fold 3. Margin 4. Bar 5. Drag handle 6. Pane 7. Rail*

### Availability & resources

| **Type** | **Resource** | **Status** |
| --- | --- | --- |
| Design | [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460) (Figma) | Available |
| [Spacing system & tokens](https://m3.material.io/styles/spacing) | Available |  |
| Implementation | [Jetpack Compose: Canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) | Available |
| [Jetpack Compose: Rulers](https://developer.android.com/reference/kotlin/androidx/compose/ui/layout/Ruler) | Available |  |
| [Android Views (MDC-Android): Canonical layouts](https://github.com/android/user-interface-samples/tree/main/CanonicalLayouts) | Available |  |
| [Jetpack Compose: Navigation3](https://developer.android.com/guide/navigation/navigation-3/migration-guide) | Available |  |

### What's new

When creating new layouts, use the layout [scaffold](#layout-scaffold--overview), start from a [canonical layout example](#layout-canonical-examples--overview), and ensure layouts scale across [breakpoints](#layout-breakpoints).

###### **May 2026**

Layout structure and design:

- Introduced layout scaffold, to create adaptive layouts efficiently
- New adaptive guidelines for mobile, desktop, and spatial devices
- Updated canonical layout examples
- [Spacing system](https://m3.material.io/styles/spacing)

Naming:

- Window size classes renamed to breakpoints
- Responsive layout renamed to [adaptive design](#layout-overview--adaptive-design)

> *Figure: Compact and expanded layouts for differently sized screens.*
> *Caption: The Material layout scaffold enables layouts to adapt across different screen sizes*

### Layout terms

- **Adaptive design**
: Techniques that allow an interface to dynamically respond to contexts like user preferences, device type, state, and breakpoints
- **Bars**
: Can frame the page to help people navigate through a product, and typically house the app bar and bottom navigation bar
- **Bidirectionality**
: A writing system that displays text and content from right-to-left (RTL)
- **Breakpoints**
: Opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes)
- **Column**
: One or more vertical blocks of content within a pane
- **Drag handle**
: The component that resizes panes
- **Fold**
: A flexible area of the screen or a hinge that separates two displays on foldable devices
- **Gap**
: The space between components or elements within a container
- **Margin**
: The space between the edge of the screen and any elements inside of it
- **Multi-window mode**
: Enables multiple apps to share the same screen simultaneously
- **Pane**
: A layout container that houses other components and elements within a single app. A pane can be fixed, flexible, floating, or semi-permanent.
- **Rails**
: The perimeter space surrounding panes that holds key elements such as navigation rails, toolbars, and pane control
- **Right-to-left (RTL) language**
: Languages written and read right-to-left, such as Arabic, Hebrew, and Farsi, used by [over 2 billion people](https://www.w3.org/International/questions/qa-scripts.en.html)
- **Rulers**
: An opinionated set of global alignment lines that help organize building blocks in a layout
- **Safety region**
: Zones reserved for system UI elements outside the application space, such as status bar or gesture bar
- **Scaffold**
: A fundamental UI design structure that provides a standard platform for assembling key screen components
- **Spacer**
: The space between two panes on a foldable device

<a id="layout-overview--parts-of-layout"></a>

## Parts of layout

### Parts of layout

#### Windows

A window frames and contains an app or product.

Many systems support multi-window views, which display multiple apps at once.

[Multi-window support guide for Android](https://developer.android.com/develop/ui/compose/layouts/adaptive/support-multi-window-mode)

> *Figure: Stacked windows with a single taskbar underneath.*
> *Caption: Two windows can be shown at once with a taskbar underneath*

On desktop, windows can be resized and moved around freely. They should adapt to various screen sizes.

[More on adaptive design](#layout-overview--adaptive-design)

> *Figure: 2 overlapping desktop windows.*
> *Caption: Windows can be moved around, resized, and adapt to different screen sizes*

#### Grids

The layout grid is the foundation for every layout. It provides a structural framework for organizing components, content, and actions.

Use the grid to:

- Group related information in columns
- Apply spacing consistently
- Create focal points for primary actions
- Align building blocks like bars, rails, and panes

[More on grids](#layout-grids-spacing--grids)

> *Figure: Side-by-side compact and expanded windows with different grid spacing.*
> *Caption: Column count, width, and spacing dynamically adjust to different breakpoints*

### Layout scaffold

#### Bars

Bars help people navigate through a product. Use bars to:

- Frame the main content
- Contain an [app bar](https://m3.material.io/components/app-bars "App bars contain page navigation and information at the top of a screen.") or [navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.")
- Span one or multiple panes

[More on bars](#layout-scaffold--bars)

> *Figure: A photo app with an app bar below the safety region.*
> *Caption: 1. App bars are placed at the top of the screen to help people navigate by providing a description of the screen and 1–2 essential actions, like search or back navigation*

#### Rails

Rails are the next level in layout after bars, filling the perimeter space surrounding panes, or floating above them. They contain key elements such as [navigation rails](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices."), [toolbars](https://m3.material.io/components/toolbars "Toolbars display frequently used actions relevant to the current page."), chat inputs, [FABs](https://m3.material.io/components/floating-action-button "Floating action buttons (FABs) help people take primary actions."), and other primary controls.

[More on rails](#layout-scaffold--rails)

> *Figure: Mobile layout with a toolbar, and a desktop layout with a start-aligned navigation rail.*
> *Caption: 1. On mobile, the rail region can contain a toolbar 2. On desktop, the rail region can contain the navigation rail*

#### Panes

Just like panes of glass that make up a window in the real world, panes in Material make up most of the layout in a window.

All content must be in a pane. A layout can contain 1–3 panes of various widths, which adapt dynamically to the [breakpoint](#layout-breakpoints--overview) (formerly window size class) and the person’s language setting. For right-to-left (RTL) languages, navigation components will be on the right.

People can navigate to or between panes. Presenting multiple panes at once can make a product more efficient and easier to use.

[More on panes](#layout-scaffold--panes)

> *Figure: 2-pane layout on a tablet.*
> *Caption: 1. First pane 2. Second pane*

##### Containment

On most devices, panes can blend in with the background. This is called implicit grouping, and helps show relationships between panes.

Explicit grouping uses distinct colors or outlines to visually delineate content.

[More on spacing to group content](#layout-grids-spacing--spacing)

> *Figure: 2 panes in an email app, with the same color as the background.*
> *Caption: In multiple-pane layouts, use color to show emphasis and close spacing to group related content*

In spatial environments, panes use a container color to separate them from the passthrough or virtual environment.

> *Figure: 2-pane layout in a spatialized environment, with a virtual reality background.*
> *Caption: Use contrast between panes and the background to create a spatial effect in XR*

#### Drag handles

Drag handles can be used to resize panes in a layout. They can:

- Adjust the width of flexible panes
- Fully collapse and expand fixed panes to quickly switch between a single and two-pane layout

> *Video: A drag handle is used to collapse a two-pane layout into a single-pane layout.*
> *Caption: Drag handles can adjust pane size in a list-detail layout*

#### Rulers

Rulers are a set of global alignment lines. They help to align elements across all layers of the layout.

[How to implement rulers in Compose](https://developer.android.com/reference/kotlin/androidx/compose/ui/layout/Ruler)

> *Figure: A 2-pane email in box, with rulers.*
> *Caption: Rulers ensure global alignment across a product, keeping margins and placement consistent*

<a id="layout-overview--adaptive-design"></a>

## Adaptive design

### What’s adaptive design?

Adaptive design is a set of techniques to change an interface to fit different contexts. While responsive design scales a single layout to fit any screen, adaptive design customizes a product to optimize the experience on each device.

Designing adaptive experiences goes beyond customizable properties like color, typography, and shape. The structure, individual components, and entire layouts can adapt based on:

- People: Individual preferences and settings
- Devices: Watch, phone, foldable, tablet, desktop, or XR device
- Usage: Screens dynamically change as a person resizes windows, changes orientation, or switches device

### Designing adaptive experiences

Layouts must be versatile, designed to adapt fluidly across three primary experience types: **mobile**, **desktop**, and **spatial**. Start with mobile and make sure your product's layout and components can scale and adapt seamlessly all the way up to spatial environments.

While each experience has different primary input methods, designs should be built with all inputs in mind—touch, pointer, and physical keyboard—since users may use your product in a desktop environment regardless of their device type.

#### Mobile

Mobile experiences include phones, foldables, and tablets.

On mobile, an app can be shown in several window modes:

- Full-screen: The app takes up the entire screen, the default for mobile
- Split-screen: Two or more apps share the screen simultaneously, common on tablets and foldables
- Bubbles: Floating windows that let people multitask without leaving their current context

> *Figure: A mobile app in full screen mode.*
> *Caption: Mobile layouts default to a full-screen window*

#### Desktop

Desktop experiences use free-form windows that adapt across [breakpoints](#layout-breakpoints).

People can use split screens, floating windows, and free-form windows for multi-tasking.

A tablet can convert to a desktop experience when a physical keyboard and mouse are connected. Similarly, Android mobile devices can transition into a desktop-like environment when connected to an external monitor.

> *Figure: 2 desktop layouts adapted to large and medium breakpoints.*
> *Caption: A desktop layout can adjust from three to two columns to fit a medium breakpoint*

#### Spatial

Extended reality (XR) experiences use multiple free-form windows within virtually limitless screens. Immersive modes, such as Android XR’s [full space](https://developer.android.com/design/ui/xr/guides/foundations), allow components to be positioned freely in 3D space.

[More on XR design](#xr-design)

> *Figure: An XR layout inimmersive full space mode.*
> *Caption: In an XR full space layout, a navigation rail can become an orbiter, and float to the side of the main pane*

### Adaptive layouts

The Material 3 adaptive system uses [panes](#layout-scaffold--panes) and [breakpoints](#layout-breakpoints) to organize content into adaptive layouts.

Panes are the building blocks of layout; a pane is a single destination in the product. For example, in a messaging app, the list of messages is one pane, and and a specific conversation thread is another.

> *Figure: Mobile and tablet in portrait layout with 1 pane. Tablet in landscape layout with 2 panes.*
> *Caption: Panes are the primary segments of a layout, and can change based on context*

As the pane or window resizes—or as someone navigates a product—panes may change size, enter and exit the screen, and reorganize themselves to make the experience more usable or easier to navigate. These patterns are called adaptive strategies. Material has three adaptive strategies that create a cohesive experience across breakpoints: [show and hide](#layout-scaffold--panes), [levitate](#layout-scaffold--panes), and [reflow](#layout-scaffold--panes).

> *Figure: A foldable open screen with 2 co-planar panes displayed side by side.*
> *Caption: Co-planar: Panes are displayed side by side*

> *Figure: A foldable open screen with a floating pane displayed above other elements.*
> *Caption: Floating: A pane is displayed above other panes or content, like a dialog*

> *Figure: A foldable open screen with a docked pane to the bottom of the screen displayed above other elements.*
> *Caption: Docked: A pane is displayed above other panes and one of its edges extends beyond one side of the screen, like a bottom sheet*

In Compose, the [Navigation 3](https://developer.android.com/guide/navigation/navigation-3) library allows multiple destinations to be shown on screen at the same time, and enables layouts to adapt seamlessly across window sizes and screens.

> *Video: A video demonstrating how navigation destinations remain consistent across screen sizes using the Navigation 3 library.*
> *Caption: Navigation destinations remain consistent regardless of screen sizes with Navigation 3*

#### Adapting components

Components can adapt in appearance, placement, and behavior based on factors like:

- Where components are placed in relation to their containers, content, and pane boundaries
- How components use space
- How components enable usage across different device and input types

Most Material components respond using three main strategies: resizing, showing and hiding, and presentation changes.

##### Resizing

Components should resize in response to their content and their placement in a layout.

For example, [buttons](https://m3.material.io/components/buttons "Buttons let people take action and make choices with one tap.") may scale along with their parent container, or hug their contents and maintain a left or right alignment.

> *Figure: A card with a button that spans the full width, and a card with a button that’s start-aligned and hugs its contents.*
> *Caption: Buttons can hug their contents or span their containers based on context*

##### Showing & hiding

Components should show and hide information, or collapse and expand to selectively reveal content that best suits the space.

For example, [list](https://m3.material.io/components/lists "Lists are continuous, vertical indexes of text and images.") items may reveal descriptions or other additional information as their parent container scales.

> *Figure: A list on mobile and on tablet. List items show additional text on tablet.*
> *Caption: List items can reveal more text on a tablet*

##### Presentation changes

Presentation changes include the orientation of elements and changes to specific properties, like color, type, and shape.

Components can also change configurations. For example, when a window size increases, a [FAB](https://m3.material.io/components/floating-action-button "Floating action buttons (FABs) help people take primary actions.") can change to an extended FAB, and [navigation rails](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.") can be automatically expanded.

> *Figure: A large desktop window with an extended FAB. A smaller window shows a standard FAB.*
> *Caption: The extended FAB can change to a standard FAB when the window is smaller*

---

<a id="layout-scaffold"></a>

# 22. Layout: Scaffold

*A fundamental UI design structure that provides a standard platform for assembling key components*

<a id="layout-scaffold--overview"></a>

## Overview

- The layout scaffold structures every piece of an adaptive layout into bars, rails, and [panes](#layout-scaffold--panes)
- Bars can frame the page to help people navigate through a product
- Rails create the perimeter space surrounding panes, creating space for elements like navigation and toolbars
- Panes hold a product’s primary content, adapting to [breakpoints](#layout-breakpoints) (previously window size classes) and other conditions

### Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [M3 Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
|  | [Spacing system & tokens](https://m3.material.io/styles/spacing) | Available |
| Implementation | [Jetpack Compose: Rulers](https://developer.android.com/reference/kotlin/androidx/compose/ui/layout/Ruler) | Available |

> *Figure: 2 diagrams of mobile and desktop layouts, identifying the parts of a scaffold.*
> *Caption: 1. Safety region 2. Bar 3. Pane 4. Rail*

<a id="layout-scaffold--bars"></a>

## Bars

### Bars

Bars frame the screen to help people navigate through a product. They typically contain an [app bar](https://m3.material.io/components/app-bars "App bars contain page navigation and information at the top of a screen.") or bottom [navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.").

Bars can span a single pane or across the full width of a window.

> *Figure: Navigation bar on mobile and app bar on desktop.*
> *Caption: 1. A navigation bar occupies the bottom bar region on mobile 2. An app bar occupies the top bar region on the web*

App bars are placed at the top of the screen to help people navigate, providing a title and 1–2 essential actions like search or back.

> *Figure: A photo app with an app bar below the safety region and above a grid of photos.*
> *Caption: 1. The app bar sits at the top of the screen, outside of the safety region*

Navigation bars let people switch between 3–5 primary UI views at [compact](#layout-breakpoints--compact) or [medium](#layout-breakpoints--medium) breakpoints.

> *Figure: A photo app with a navigation bar below a grid of photos.*
> *Caption: 1. The navigation bar sits at the bottom of the screen, above the safety region*

#### Safety region

Bars are placed adjacent to the safety regions, which contain [system UI](https://developer.android.com/develop/ui/compose/system/system-bars) elements.

The safety region shouldn’t contain primary content.

> *Figure: A photo app with a safety region above an app bar and grid of photos.*
> *Caption: 1. The safety region—at the top and bottom edges of the screen on compact devices—protect system UI elements*

<a id="layout-scaffold--rails"></a>

## Rails

### Rails

Rails are the next level in layout after bars, filling the perimeter space surrounding panes or floating above them.

> *Figure: Rail regions highlighted, a bottom toolbar on mobile, and a leading and trailing rail on desktop.*
> *Caption: Rails occupy the spaces immediately adjacent to bars: 1. A toolbar sits above the navigation bar 2. A navigation rail and companion rail occupy the leading and trailing sides of a large window*

On compact screens, the top and bottom rail regions can be used for components like:

- [Toolbars](https://m3.material.io/components/toolbars "Toolbars display frequently used actions relevant to the current page.")
- Chat inputs
- [FABs](https://m3.material.io/components/floating-action-button "Floating action buttons (FABs) help people take primary actions.")
- Other primary controls related to an individual screen

> *Figure: A mobile photo app highlighting a toolbar above a navigation bar.*
> *Caption: 1. On mobile, a toolbar can float in the rail region*

On larger screens, there are rails on the sides of the screen (as well as top and bottom). The leading side rail region commonly holds the [navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.").

> *Figure: A photo app on desktop, highlighting an expanded navigation rail.*
> *Caption: At larger breakpoints, the leading rail region can be occupied by an expanded navigation rail*

The rail region on the trailing side of a large screen can hold supporting controls or actions that modify or relate to the content in a pane.

> *Figure: A photo app on desktop, highlighting a trailing vertical toolbar.*
> *Caption: The rail region can also be occupied by a vertical toolbar or other controls*

In [XR](#xr-design--overview), rail components can become [orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters), which float outside the visible content area.

> *Figure: A photo app in immersive XR, with a navigation rail floating outside the pane.*
> *Caption: In full space, an XR navigation rail can float outside the main content as an orbiter*

<a id="layout-scaffold--panes"></a>

## Panes

### Panes

All layouts are made up of 1–3 panes. The type of layout and amount of panes you choose should depend on the [breakpoint](#layout-breakpoints) (previously window size classes) and the type of product being built.

> *Figure: A two-pane layout on desktop.*
> *Caption: Layouts often include multiple panes that work together*

All layouts are made up of 1–3 visible panes. The type of layout and amount of panes you choose should depend on the [breakpoint](#layout-breakpoints) and the type of product you're building.

| Breakpoint | Recommended pane total | Other pane totals |
| --- | --- | --- |
| Compact | 1 | -- |
| Medium | 1 | 2 |
| Expanded | 2 | 1 |
| Large | 2 | 1 |
| Extra-large | 2 | 1, 3 |

Panes can be:

- Fixed: Width doesn’t change based on available space
- Flexible: Width changes based on available space, and can grow and shrink

All layouts need at least one flexible pane.

> *Figure: A device with 2 panes: 1 fixed and 1 flexible.*
> *Caption: 1. Fixed pane 2. Flexible pane*

Panes can be permanent or temporary. Temporary panes can appear and be dismissed when necessary, affecting the layout and size of other panes.

> *Figure: 2 permanent panes.*
> *Caption: Panes can be displayed permanently side by side*

> *Video: Right pane with a close button being dismissed. The left pane fills the available space.*
> *Caption: Temporary panes can be dismissed*

#### Single-pane layouts

Single-pane layouts use one flexible pane that extends to fit the available space in a layout’s width. They can be used at any [breakpoint](#layout-breakpoints), but are recommended for [compact](#layout-breakpoints--compact) and [medium](#layout-breakpoints--medium).

> *Figure: A mobile screen with 1 flexible pane.*
> *Caption: A single flexible pane adapts to fit any breakpoint*

#### Two-pane layouts

**Split-pane layout**

A split-pane layout keeps the spacer visually centered. It’s best for foldable devices and dynamic layouts.

When a [navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.") or [drawer](https://m3.material.io/components/navigation-drawer "Navigation drawers let people switch between UI views on larger devices. In the expressive update, use an expanded navigation rail.") is present, it only reduces the size of one pane. The other pane remains at 50% of the window width.

> *Figure: 2 flexible panes in a split-pane layout.*
> *Caption: The navigation and first pane should be 50% of the window width to keep the spacer centered*

With a [navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices."), or no navigation, both panes span 50% of the window width by default.

> *Figure: 2 flexible panes at 50% width, with a navigation bar below them spanning the whole window.*
> *Caption: With no navigation rail visible, split-pane layouts set each pane to 50% width by default*

**Fixed-and-flexible layout**

This layout is common for [expanded](#layout-breakpoints--expanded), [large](#layout-breakpoints--large-extra-large), and [extra-large](#layout-breakpoints--large-extra-large) breakpoints. The fixed-and-flexible panes can appear in whichever order is best for the content.

The fixed pane is often temporary, and used for side sheets or lists with light information density.

> *Figure: Fixed and flexible panes arranged 2 different ways.*
> *Caption: 1. Fixed pane 2. Flexible pane*

#### Three-pane layouts

While less common, the extra-large breakpoint supports using a standard [side sheet](https://m3.material.io/components/side-sheets "Side sheets show secondary content anchored to the side of the screen.") as a third pane. When the side sheet is present, the expanded navigation rail can remain visible, change into a collapsed navigation rail, or hide completely. Don't use more than three panes.

Note: Fixed panes at this breakpoint are recommended to be 412dp, but side sheets have a default maximum width of 400dp.

> *Figure: Extra large breakpoint with 2 panes and a side sheet acting as a third pane.*
> *Caption: 1. A standard side sheet can be used as a third pane*

### Pane expansion & resizing

Panes can be resized, expanded, and collapsed using [drag handles](#layout-overview--parts-of-layout).

- In a split-pane layout, both flexible panes can be freely adjusted, or can snap to certain widths.
- In a fixed-and-flexible layout, the drag handle can fully collapse and expand the fixed pane. This makes it easy to switch between a single-pane and two-pane layout.

The drag handle should also toggle between layout sizes when selected. This can be a tap, double tap, or long press.

> *Video: A drag handle is used to collapse a two-pane layout into a single-pane layout.*
> *Caption: Drag handles can adjust pane size in a list-detail layout*

At expanded, large, and extra-large breakpoints, two-pane layouts can be customized to snap to set widths when resized.

The recommended custom widths are:

- 360dp
- 412dp
- Split-pane with spacer centered visually

> *Video: A drag handle adjusts the panes to recommended custom widths.*
> *Caption: Panes can snap to custom widths when releasing the drag handle*

#### Persistent pane resizing

The persistent resizing behavior remembers a person's pane width preference. Use this for most resizable layouts.

> *Video: Resizing the panes and then resetting the app preserves the set width.*
> *Caption: Pane widths persist even after a person closes the app*

The width persists even after a [breakpoint](#layout-breakpoints) change. This means that if a two-pane layout is collapsed to one pane at any size, it’ll remain collapsed even when changing breakpoints.

> *Video: Resizing the panes and then rotating a tablet back and forth preserves the set width.*
> *Caption: When a two-pane layout is resized to a single full-width pane, that pane should remain at full-width after switching breakpoints*

#### Temporary pane resizing

The temporary resizing behavior doesn't remember a person’s preferences for pane width. This is primarily used in supporting pane layouts where resizing is uncommon.

> *Video: Resizing the panes and then closing the second pane resets the set width when expanded again.*
> *Caption: Supporting pane layouts can have a pane drag handle to temporarily resize the secondary content*

With temporary resizing, panes should always return to the default layout after the pane or product is closed and reopened. This ensures content is a suitable size for most interactions.

> *Video: Layouts with temporary resizing reset any custom widths to the default.*
> *Caption: The pane width can be temporarily adjusted using the drag handle, but will return to the default layout*

### Displaying multiple panes

Multiple panes can be displayed in three ways: co-planar, floating, or docked. The layout depends on breakpoint, what the pane does, and how people interact with it:

- Co-planar: Two side-by-side panes. To stay accessible, persistent utilities like tool panels should be co-planar with primary content.
- Floating: A small pane displays above larger panes. Temporary tasks should remain floating regardless of breakpoint, such as a dialog.
- Docked: A small pane pinned to the edge of a window. For example, a [bottom sheet](https://m3.material.io/components/bottom-sheets "Bottom sheets show secondary content anchored to the bottom of the screen.") can be docked to show additional actions.

> *Figure: A foldable open screen with 2 co-planar panes displayed side by side.*
> *Caption: Co-planar: Panes are displayed side by side*

> *Figure: A foldable open screen with a floating pane displayed above other elements.*
> *Caption: Floating: A pane is displayed above other panes or content, like a dialog*

> *Figure: A foldable open screen with a docked pane to the bottom of the screen displayed above other elements.*
> *Caption: Docked: A pane is displayed above other panes and one of its edges extends beyond one side of the screen, like a bottom sheet*

### How panes adapt

Pane layouts can adapt using three strategies: **show and hide, levitate,** or **reflow**. When a window is resized or changes orientation, these strategies allow panes to reorganize themselves to preserve context and meaning.

#### Show and hide

As the [breakpoint](#layout-breakpoints) size or orientation changes, panes can enter and exit the screen or appear next to one another.

> *Video: 1 pane animates off-screen when the device is vertical, then reappears when horizontal.*
> *Caption: A pane can be shown or hidden depending on the available space and orientation*

#### Levitate

Panes can be elevated above other content as **floating** or **docked** panes. This strategy helps panes appear relative to their triggers.

Floating panes:

- Appear in front of the body content
- Can be customized to be dragged or resized

When adding controls that resize or move a floating pane, provide accessible controls.

> *Video: 1 pane floats on top of the other when the device changes to a vertical orientation.*
> *Caption: A co-planar pane can float when switching breakpoint or orientation*

On large screens:

- Floating panes are the default
- The scrim behind a floating pane is optional

> *Figure: 2 ways of showing floating panes on large screens, with and without a scrim.*
> *Caption: 1. Floating pane with a scrim 2. Floating pane without a scrim*

Docked panes are usually at the bottom of the window, like a [bottom sheet](https://m3.material.io/components/bottom-sheets "Bottom sheets show secondary content anchored to the bottom of the screen.").

At [medium](#layout-breakpoints--medium) and [expanded breakpoints](#layout-breakpoints--expanded), docked panes can adapt into floating panes.

> *Video: A docked pane on mobile turning into a floating pane on desktop.*
> *Caption: A docked pane can adapt into a floating pane at medium and expanded breakpoints*

Alternatively, at medium and expanded breakpoints, a docked pane can adapt into a co-planar pane.

> *Video: A docked pane on the lower half of a mobile screen changes to a co-planar pane on a larger screen.*
> *Caption: A docked pane can also adapt into a co-planar pane at medium and expanded breakpoints*

On large screens, consider changing docked panes into co-planar panes.

> *Figure: A docked pane on mobile and a co-planar pane on a tablet.*
> *Caption: 1. A compact screen can have a docked pane 2. On a large screen, it should change to a co-planar pane*

#### Reflow

Panes can be reorganized on screen as the breakpoint or orientation changes, also known as reflow.

For example, in a vertical orientation, the supporting pane can move underneath the primary pane.

> *Video: A supporting pane changes orientation and location as the screen changes orientation.*
> *Caption: In a vertical orientation, the supporting pane can move below the primary pane*

Reflow also applies to breakpoints. When there’s not enough horizontal space for panes, they can stack vertically instead.

> *Video: A supporting pane on the right side of a large horizontal screen moves to the bottom of a vertical small screen.*
> *Caption: Panes can change size, location, and orientation when switching screen sizes*

### Spatial panels

On XR devices, pane layouts can be presented in disconnected [spatial panels](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content."). These panels must have clear containment to make them easy to see on any background.

The content in a spatial panel can use [implicit grouping](#layout-grids-spacing--spacing) when the pane has an explicit container to distinguish it from the environment.

> *Figure: 2-pane layout in XR with implicit content grouping and a virtual reality background.*
> *Caption: When a pane uses explicit containment, content can use implicit grouping*

### Accessibility considerations

**Coplanar panes**

- The focus order should match the visual arrangement of the panes on screen

**Floating panes**

Modal floating pane:

- When active, the elements behind it can’t be interacted with
- Focus moves automatically to the first element in the pane, and when the pane is closed, focus moves back to the element that triggered it, like a dialog
- If triggered automatically, focus should still move to it, but when it’s closed, focus should go to the next most logical element on screen
- It disappears when a person interacts with something behind it.

Non-modal floating pane:

- When open, other parts of a product can be interacted with
- Focus should be able to move to and from the pane
- The pane should be available in a logical reading order of the screen

**Docked panes**

- Have the same focus requirements as modal and non-modal panes
- The focus order should match the visual arrangement of the panes on screen

---

<a id="layout-grids-spacing"></a>

# 23. Layout: Grids & spacing

*Grids and spacing organize content and actions for any layout*

<a id="layout-grids-spacing--overview"></a>

## Overview

- Grids create a consistent foundation and adapt across [breakpoints](#layout-breakpoints--overview) (previously window size classes)
- Use spacing to group related information and direct people’s attention to key actions
- Density helps people see and compare more information in data-heavy views

> *Figure: Mobile and desktop UIs with grid lines.*
> *Caption: Layouts in Material are based on a grid that adapts across all screen sizes*

### Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [M3 Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| [Spacing system & tokens](https://m3.material.io/styles/spacing) | Available |  |
| Implementation | [Jetpack Compose: Rulers](https://developer.android.com/reference/kotlin/androidx/compose/ui/layout/Ruler) | Available |

### What’s new

###### **May 2026**

- How to use grids and rulers to adapt layouts across devices
- Expressive spacing guidelines

> *Figure: Tablet with content divided into 8 columns. Each pane of content is 4 columns wide.*
> *Caption: As screen size increases, additional columns allow for a richer layout*

<a id="layout-grids-spacing--grids"></a>

## Grids

- Layouts in Material are based on a grid that adapts across all [breakpoints](#layout-breakpoints) (previously window size classes)
- Parts of the layout [scaffold](#layout-scaffold) like rails and panes are positioned on this grid to create consistent adaptive layouts
- The structure and spacing values used in a grid can add personality to a product’s layout

### How to use grids

#### Start with placing grid columns

Grids adapt across [breakpoints](#layout-breakpoints). As the size increases, column count, width, and spacing change as well.

> *Figure: A mockup of grid columns, showing compact, medium/expanded, and large/extra-large breakpoints.*
> *Caption: The number and size of columns changes based on breakpoints*

When moving between sizes, column count may increase to show more content or controls.

> *Figure: A course listing on a compact screen, with 4 columns.*
> *Caption: On compact screens, fewer columns are used to create a focused layout*

> *Figure: A course listing on a foldable screen, with 8 columns.*
> *Caption: As screen size increases, for example when a foldable screen is unfolded, additional columns allow for a richer layout*

#### Place bars & rails

Populate regions of the layout [scaffold](#layout-scaffold) that are closest to the edges of the screen’s usable space first. This may include:

- Bars like the [navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.") and [rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.")
- Components like [toolbars](https://m3.material.io/components/toolbars "Toolbars display frequently used actions relevant to the current page.") and [app bars](https://m3.material.io/components/app-bars "App bars contain page navigation and information at the top of a screen.")

> *Figure: A compact screen with a toolbar highlighted.*
> *Caption: The bar region can contain a toolbar*

> *Figure: A large screen with a leading navigation rail highlighted.*
> *Caption: The rail region on larger screens usually contains a navigation rail*

#### Place panes

Next, populate the main region of the screen with panes with content and components, based on available space and structure.

See the [canonical layout examples](#layout-canonical-examples) for ideas on which panes are appropriate for a product.

> *Figure: Mobile UI with 1 pane. Foldable UI with 2 panes in a supporting pane layout.*
> *Caption: 1. Primary pane 2. Supporting pane*

### Rulers & alignment

Rulers are a set of recommended global alignment lines that help create consistent focal points in a product, while keeping content and components consistently aligned.

[How to implement rulers in Compose](https://developer.android.com/reference/kotlin/androidx/compose/ui/layout/Ruler)

> *Figure: 1 compact and 1 desktop UI mapping rulers.*
> *Caption: 1. Margin 2. Bar or safety region 3. Title 4. Content 1 5. Content 2 6. Content 3 7. Content 4 8. Bar or safety region 9. Rail*

#### Bar & safety rulers

Bar and safety rulers reserve space for [system UI](https://developer.android.com/training/system-ui) elements like the status bar and gesture navigation.

They ensure actionable content like [app bars](https://m3.material.io/components/app-bars "App bars contain page navigation and information at the top of a screen.") aren’t covered by system UI.

> *Figure: 2 mobile UIs showing bar and safety rulers at the top and bottom.*
> *Caption: Bar and safety rulers align to the edges of a screen’s usable space, providing a reference for where system UI like the status bar or gesture navigation appear*

#### Title rulers

The title ruler creates consistency for the screen’s title, aligning the text, icons, and other components in an app bar.

> *Figure: 1 mobile and 1 desktop UI showing title rulers.*
> *Caption: The title ruler aligns with the title in an app bar*

#### Content rulers

Use content rulers to align and anchor key content, such as headlines and [carousels](https://m3.material.io/components/carousel "Carousels show a collection of items that can be scrolled on and off the screen.").

- First content ruler: Emphasizes major blocks like hero images, headlines, or primary components
- Secondary rulers: Determine where supplementary text or actions begin

> *Figure: 1 mobile and 1 desktop UI showing content rulers.*
> *Caption: Content rulers offer flexible alignment options to help create a consistent layout across a product*

> *Video: Carousel and text resizing to align with content rulers, creating a structured layout.*
> *Caption: Realigning primary components or content to a content ruler can create strong hierarchy and visual rhythm across a product*

#### Ruler options

Margin rulers come with some wiggle room to determine how tight or loose a product’s content feels on-screen. The standard ruler can be adjusted to the left or right.

Choosing a narrower or wider margin can create or remove negative space, or create expressive moments in a content-forward product.

> *Video: Mobile UI showing a recipe layout where text margins narrow while the hero photo expands.*
> *Caption: Margin rulers can adjust to create more or less negative space*

Rulers can also be used to create more immersive experiences. For example, a photo grid can take the full width of the screen, while components like [search](https://m3.material.io/components/search "Search lets people enter a keyword or phrase to get relevant information.") use wider margins.

> *Figure: Mobile UI for a photo app showing a full-width image grid and a search bar with wide margins.*
> *Caption: Rulers allow components and media to use different margin widths*

<a id="layout-grids-spacing--spacing"></a>

## Spacing

- Spacing helps group content, direct attention, and shape the personality of a product
- A denser layout can feel more serious and focused, while a more spacious layout can feel calm and open
- Material’s spacing system can adapt to [breakpoints](#layout-breakpoints) and density settings. [More on the spacing system](https://m3.material.io/styles/spacing)

> *Figure: 2 screens: 1 mobile with tight spacing, 1 desktop with wider spacing.*
> *Caption: Desktop layouts can use more generous spacing than mobile layouts*

### Spacing to group content

Grouping connects related elements that share context, such as an image and its caption. Use spacing to visually tie elements together and establish boundaries between unrelated items.

> *Figure: Photo of dumplings with a caption reading “restaurants in the area”.*
> *Caption: Placing a caption under an image creates an implicit group*

**Explicit grouping** uses visual boundaries like outlines, dividers, and shadows to group related elements in an enclosed area.

It can also indicate that an item is interactive, such as:

- List items between dividers
- A card displaying an image and its caption

> *Figure: A contact grouped in an outlined card with a photo and caption.*
> *Caption: Outlines define clear boundaries to explicitly group elements*

**Implicit grouping** uses close proximity and open space (rather than lines and shadows) to group related items.

For example, the items in a carousel are placed close together, with space around the composition to separate them from other content.

> *Figure: Carousel of food-related photos.*
> *Caption: Close spacing implicitly groups carousel images*

### Spacing to direct attention

Use rhythm, similarity, and other grouping principles to distinguish and highlight important elements.

#### Rhythm

Consistent spacing between related elements or groups makes them easier to navigate with the eye.

> *Figure: 4 art courses in a row of cards with consistent horizontal spacing and different heights.*
> *Caption: Cards should maintain consistent horizontal spacing to establish a strong rhythm when their height varies*

#### Similarity

Similar elements should have the same spacing and sizing in a layout to show they’re related.

Leading elements like thumbnails, avatars, or icons should always be aligned.

> *Figure: 3 shopping basket list items with the same thumbnail sizes and text styles.*
> *Caption: Thumbnails in a shopping basket should use identical sizes and styles to signal that each one represents a product, even if the original photos have different aspect ratios*

#### Proximity

Place components near each other to create cohesive groups. This helps people understand the relationships between information and actions.

For example, buttons should be close to the content they’re affecting.

> *Figure: Email message with Reply and Reply all buttons positioned close together.*
> *Caption: Placing two buttons as a group near content implies they’ll both affect it in similar ways*

#### Continuity

Place related elements in a container, row, or column to establish a clear group or relationship.

> *Figure: Clothing product page with a horizontal row of size chips, with 6 selected.*
> *Caption: Use a row of chips to signal a single, unified control*

### Spacing as expression

Give the most important content, tasks, or actions visual prominence with generous spacing and the brightest surfaces.

#### Focal points

Consistent placement of key actions and information helps build recognizable focal points across a product.

> *Figure: 2 mobile screens showing carousels with identical layouts and title placement.*
> *Caption: Carousel images, categories, and titles should appear in a consistent location across pages*

#### Negative space

Allow negative space to give form and meaning to elements on screen. Framing important actions or content with generous spacing creates emphasis.

> *Figure: A mobile screen shows generous negative space around carousel images.*
> *Caption: Negative space gives shape and emphasis to the course header*

<a id="layout-grids-spacing--density"></a>

## Density

- Information density is the consideration of the amount of information visible on the screen
- The default target size should be at least 48x48 CSS pixels
- People can change density as long as the density controls are accessible
- Apply density thoughtfully; not every layout needs it
- Layout and component scaling (component adaptation or component density) can allow people to scan, view, or compare more information at once

> *Video: A website design with a denser arrangement of text and graphics.*
> *Caption: Information density can change based on context and preference*

> *Video: 5 components scaling with multiple size examples.*
> *Caption: Consider whether components should scale*

**Information density**

- Information density can be achieved through layout and design decisions without using component scaling
- Some people may not benefit from increased density

**Component scaling**

- Components can adapt and change dimensions to help people scan, view, or compare different amounts of information
- Don't apply component scaling by default if it would result in a target below 48x48 CSS pixels

> *Video: An email app with “Appearance settings” open to change information density between cozy, comfortable, and compact.*
> *Caption: Information density and component scaling can be used together to provide more information and additional user control*

### Information density

Information density refers to the amount of content (such as text, images, or videos) in a given space.

A layout’s spacing dimensions, including margins, spacers, and padding, can change to increase or decrease its information density. High density layouts are useful when people need to scan, view, or compare a lot of information, such as in a data table. Increasing the layout density of lists, tables, and long forms makes more content available on-screen.

Consider density settings in the context of a device. Although a person may prefer a denser layout for desktop, they may not for mobile. Density shouldn’t automatically change across [breakpoints](#layout-breakpoints) or orientation unless a person changes it.

> *Figure: 2 layouts: 1 with low density and 1 with high density.*
> *Caption: Consider using higher density information design when people need to scan lots of information*

> *Figure: News website on desktop displaying a high information density.*
> *Caption: Consider the amount and priority of information on-screen. Higher density can be useful for data-rich products where people expect to scan lots of information quickly. Examples: News, financial portals, dashboards*

> *Figure: News website on desktop displaying a low information density.*
> *Caption: Lower density can be better for sites prioritizing aesthetics, a focused message, less information, or easier navigation*

### Component scaling

The component density scale controls the internal spacing of individual components.

The density scale is numbered, starting at 0 for a component’s default density. The scale moves to negative numbers (-1, -2, -3) as space decreases, creating higher density.

Higher density is typically applied by decreasing the top and bottom padding or overall height by 4dp.

> *Figure: 3 buttons with densities of 0, -1, -2.*
> *Caption: Apply component density based on the needs and layout of a design*

Center the grouped element within the component container.

Text size shouldn’t change as the container size scales.

> *Figure: Text field showing 20dp between label and input*
> *Caption: The measurement between the label and input is 20dp*

> *Figure: Parent container showing label above input.*
> *Caption: The label and input are centered within their parent container*

> *Figure: Dropdown menu with high density items and selectable space height of 38dp.*
> *Caption: Don’t increase density in UIs that involve focused tasks, such as selecting from a menu. It reduces usability by limiting selectable space.*

> *Figure: Single-line snackbar with high density.*
> *Caption: Don't increase the density in components that alert a person of changes, such as snackbars or dialogs*

#### Avoid applying component scaling by default

People should be able to **opt in** to dense layouts and components.

To ensure density settings can be easily reverted, settings interactions must use default target sizes (48x48 CSS pixels).

Don't scale layouts below 48x48dp by default.

> *Video: A density menu with large, medium, and small options to customize the screen layout of a table on desktop.*
> *Caption: People can opt in to dense layouts in settings*

### Targets

Dense components can be less accessible because interactive elements are smaller, so use caution when increasing information density.

> *Figure: Selectable target of only 40dp.*
> *Caption: Use caution when applying component scaling where selectable targets will be reduced to less than 48x48dp. Only apply density where it provides a better experience.*

Use caution when applying density to interaction targets. Accessible targets should retain a minimum of 48x48dp, even if the visual element, such as an icon, is smaller.

> *Figure: Settings button icon is 24x24dp, but has interaction target of 48x48dp.*
> *Caption: The target should remain 48x48dp, even if the icon is smaller*

> *Figure: Button with height of 36dp and interaction target of 48dp.*
> *Caption: The interaction target of a common button can be larger, as long as it meets the 48x48dp minimum size*

### Pixel density

Pixel density is the number of pixels per inch. High-density screens have more pixels per inch than low-density ones. Elements with the same pixel dimensions appear larger on low-density screens and smaller on high-density screens.

To calculate pixel density:

Pixel density = Screen width (or height) in pixels / Screen width (or height) in inches

> *Figure: Magnified UI element showing a high number of pixels in the focus area.*
> *Caption: High-density elements have more pixels per inch*

> *Figure: Magnified UI element showing a low number of pixels in the focus area.*
> *Caption: Low-density elements have fewer pixels per inch*

#### Density-independent pixels

Density-independent pixels, written as dp, are flexible units that scale to have uniform dimensions on any screen. They provide a flexible way to accommodate a design across devices. The Material design system uses density-independent pixels to display elements consistently on screens with different densities.

A dp is equal to one physical pixel on a screen with a density of 160.

To calculate dp:
dp = (width in pixels * 160) / screen density

> *Figure: Screen with grid representing a low number of pixels.*
> *Caption: Low-density screen displayed with density independence*

> *Figure: Screen with grid representing a high number of pixels.*
> *Caption: High-density screen displayed with density independence*

| Screen physical width | Screen density | Screen width in pixels | Screen width in dps |
| --- | --- | --- | --- |
| 1.5 in | 120 | 180 px | 240dp |
| 1.5 in | 160 | 240 px |  |
| 1.5 in | 240 | 360 px |  |

---

<a id="layout-breakpoints"></a>

# 24. Layout: Breakpoints

*Breakpoints ensure layouts work across a wide range of devices*

<a id="layout-breakpoints--overview"></a>

## Overview

Material uses breakpoints to create adaptive designs that work across devices:

- There are five main [breakpoints](#layout-breakpoints): compact, medium, expanded, large, and extra-large
- Layouts typically transition from a single pane to two or three panes as window size increases
- When moving across breakpoints, decide which elements to reveal, divide, resize, reposition, or swap

### Breakpoints overview

A breakpoint (previously window size class) is the window size at which a layout needs to change to match available space, device conventions, and ergonomics. These apply to Android and web.

All devices fall into one of five Material breakpoints:

- Compact
- Medium
- Expanded
- Large
- Extra-large

Rather than designing for an ever-increasing number of display states, focusing on breakpoints ensures layouts work across a wide range of devices.

> *Figure: 3 breakpoints from small to expanded.*
> *Caption: 1. Compact 2. Medium 3. Expanded*

Large and extra-large breakpoints are used on devices like laptops, desktops, and external monitors.

> *Figure: 2 devices with large and extra-large breakpoints.*
> *Caption: 1. Large 2. Extra-large*

**Design for breakpoints instead of specific devices because:**

- The amount of available window space is dynamic and changes based on user behavior, such as multi-window modes or unfolding a foldable device
- Devices fall into different breakpoints based on orientation

| Breakpoint | Width (dp) | Common devices |
| --- | --- | --- |
| Compact | Under 600dp | Phone in portrait |
| Medium | 600–839dp | Tablet in portrait  Foldable in portrait (unfolded) |
| Expanded | 840–1199dp | Phone in landscape  Tablet in landscape  Foldable in landscape (unfolded)  Desktop |
| Large | 1200–1599dp | Desktop |
| Extra-large | 1600dp+ | Desktop  Ultra-wide monitors |

#### Height breakpoints

On Android, compact, medium, and expanded breakpoints are also available for [height](https://developer.android.com/develop/ui/compose/layouts/adaptive/support-different-display-sizes#window_size_classes). These can be used to adjust the layout when available vertical space is unusually small or large. However, since most layouts contain vertically scrolling content, it's rare that layouts need to adjust to available height.

### Designing across breakpoints

> *Figure: An email app shown at 3 breakpoints: compact, medium, and expanded.*
> *Caption: Products should automatically adapt to any breakpoint*

> *Figure: 2 screens at large and extra-large breakpoints.*
> *Caption: A product’s layout should adjust to fit each breakpoint. For example, a large window can have two panes, while an extra-large window can have three.*

Each product view should have a layout for the breakpoints most appropriate for your platform and users.

Different components are recommended for performing the same function across the five layouts.

| Breakpoint | Panes | Navigation | Communication | Action |
| --- | --- | --- | --- | --- |
| Compact | 1 | Navigation bar, modal expanded  navigation rail | Simple dialog  Full-screen dialog | Bottom sheet |
| Medium | 1 (recommended) or 2 | Navigation bar, modal expanded  navigation rail | Simple dialog | Menu |
| Expanded | 1 or 2 (recommended) | Modal or standard expanded  navigation rail | Simple dialog | Menu |
| Large | 1 or 2 (recommended) | Modal or standard expanded  navigation rail | Simple dialog | Menu |
| Extra-large | 1 to 3 (recommended) | Modal or standard expanded  navigation rail | Simple dialog | Menu |

Start by designing for one breakpoint, then adjust the layout for the next size by asking these five questions:

#### 1. What should be revealed?

Parts of the UI that are hidden on smaller devices can be revealed in larger layouts.

For example:

- On mobile, the navigation rail is collapsed by default
- On an expanded device, the navigation rail can be open by default, revealing more actions and features

> *Figure: Email app layouts in compact and expanded windows.*
> *Caption: A product’s navigation rail can be revealed in an expanded layout*

The same can be applied to [panes](#layout-scaffold--panes). Larger layouts can simultaneously display an inbox pane and a pane containing a selected conversation. Additional space doesn’t just mean making the same thing bigger.

> *Figure: Messaging app layouts in compact and expanded windows.*
> *Caption: An expanded layout for a messaging app reveals a second pane with the selected conversation*

#### 2. How should a screen be divided?

When dividing a screen into layout panes, consider the breakpoint:

- Compact and medium breakpoints:  A single pane works best
- Expanded and large breakpoints:  Two panes are recommended
- Extra-large breakpoints: Consider using three panes

> *Figure: A compact and medium window have a single pane. A larger window has 2 panes.*
> *Caption: Compact and medium breakpoints should use a single pane, while larger breakpoints can use two*

At medium breakpoints, two panes are useful when they contain low-density content with clear actions.

Don’t use two panes in medium layouts with high information density, as it can reduce usability.

> *Figure: Medium window with 2 panes with low-density content: an email setting menu and a list of setting switches.*
> *Caption: A settings view with low-density content and quick actions is a good use of two panes in a medium layout*

> *Figure: Video app in a medium window has 1 pane in portrait layout and 2 in landscape.*
> *Caption: Rotating a device often changes the breakpoint. A layout can have two panes in landscape orientation, and one pane in portrait.*

Single-pane layouts can focus attention on one action or view, creating a distraction-free environment for a specific goal such as:

- Playing a game
- Watching a movie
- Video calls
- Creative applications

> *Figure: Video app in a single-pane landscape layout at an expanded breakpoint.*
> *Caption: Consider using an immersive single-pane layout for video calls*

#### 3. What should be resized?

UI elements that are small on compact screens can grow as breakpoints increase. Panes can also expand to rearrange elements and make better use of space.

Consider resizing:

- Cards
- Feeds
- Lists
- Panes

Resizing can highlight imagery and improve text readability. This type of adaptation affects the scale of content and the relationship between objects on screen. For example, a vertical card on mobile can adjust its margins, orientation, text size, and density to better fit a tablet.

Across all breakpoints, adjust margins and type styles to keep text between 40–60 characters per line.

> *Figure: 2 cards in compact and medium layouts. The image and text are rearranged and resized to be more legible in the medium layout.*
> *Caption: A small card in a compact layout can be resized larger in a medium or expanded layout*

#### 4. What should be repositioned?

A UI and its components can reflow or reposition to make use of additional space on expanded screens and in resized panes. Repositioning is also a way to match the ergonomic and input needs that change across device sizes, such as shifting actions from the bottom of a compact window to the leading edge of medium and expanded windows. This method is similar to responsive design on the web.

Consider:

- Repositioning cards
- Adding a second column of content
- Creating a more complex layout of photos
- Introducing more negative space
- Ensuring reachability for navigation and interactive elements

Internal elements can be anchored to the left, right, or center as a parent container scales. Internal elements can also maintain fixed positions, such as a floating action button (FAB) in a navigation rail.

> *Figure: Comparison of compact and medium breakpoints with tabs anchored to the middle of each layout.*
> *Caption: Tabs can remain anchored to the middle of a layout at both compact and medium breakpoints*

In the case of a button, the icon and text label within the button container can remain anchored to each other, staying centered as the button container scales horizontally.

> *Figure: Label text remains the same size and centered as button size increases.*
> *Caption: Button icons and label text can remain anchored to each other no matter the width*

#### 5. What should be swapped?

As a layout changes across breakpoints, components with similar functions can also be exchanged. This makes it possible to adjust a layout for large-scale changes to the ergonomic and functional qualities of an interface.

For example, a bottom navigation bar in a compact layout can be swapped with a navigation rail in a medium layout.

> *Figure: A compact layout’s navigation bar becomes a navigation rail in an expanded layout.*
> *Caption: Swap a navigation bar in a compact layout for a navigation rail in a medium or expanded layout*

Likewise, a navigation rail can swap from collapsed to expanded at larger breakpoints.

Use caution when swapping components. Make sure:

- The interchangeable components are functionally equivalent
- The component swap serves a functional and ergonomic purpose

Don’t swap a button for a chip. Be careful when changing between list items and cards.

> *Figure: A compact layout’s navigation rail expands in an extra-large layout.*
> *Caption: A collapsed navigation rail in medium or expanded layouts can become an expanded navigation rail in large or extra-large layouts*

> *Figure: A button is swapped out for a menu in a food delivery app.*
> *Caption: Don’t arbitrarily swap components that aren’t functionally equivalent, such as swapping a button with a menu*

#### Common swappable components

| Component type | Compact | Medium | Expanded |
| --- | --- | --- | --- |
| Navigation | [Navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.") | [Collapsed navigation rail](https://m3.material.io/components/navigation-rail "Collapsed navigation rails take up minimal space and are best for medium windows and larger.") | [Collapsed navigation rail](https://m3.material.io/components/navigation-rail "Collapsed navigation rails take up minimal space and are best for medium windows and larger.") |
| Navigation | Modal [expanded navigation rail](https://m3.material.io/components/navigation-rail "Expanded navigation rails show text labels and an extended FAB, and can be default or modal.") | Modal [expanded navigation rail](https://m3.material.io/components/navigation-rail "Expanded navigation rails show text labels and an extended FAB, and can be default or modal.") | Standard [expanded navigation rail](https://m3.material.io/components/navigation-rail "Expanded navigation rails show text labels and an extended FAB, and can be default or modal.") |
| Communication | Basic or [full-screen dialog](https://m3.material.io/components/dialogs "Full-screen dialogs fill the entire screen, displaying actions that require a series of tasks to complete. They're often used for creating a calendar entry.") | [Basic dialog](https://m3.material.io/components/dialogs "Basic dialogs interrupt users with urgent information, details, or actions. They're often used for alerts, quick selection, or confirmation.") | [Basic dialog](https://m3.material.io/components/dialogs "Basic dialogs interrupt users with urgent information, details, or actions. They're often used for alerts, quick selection, or confirmation.") |
| Supplemental selection | [Bottom sheet](https://m3.material.io/components/bottom-sheets "Bottom sheets show secondary content anchored to the bottom of the screen.") | [Menu](https://m3.material.io/components/menus "Menus display a list of choices on a temporary surface.") | [Menu](https://m3.material.io/components/menus "Menus display a list of choices on a temporary surface.") |

<a id="layout-breakpoints--compact"></a>

## Compact

Layouts for compact [breakpoints](#layout-breakpoints) are for **screen widths smaller than 600dp.**

> *Figure: Messaging app at a compact breakpoint.*
> *Caption: A compact breakpoint focuses on a single view*

### Navigation

Use a navigation bar or modal expanded navigation rail.

Place navigation components close to the edge of the screen where they’re easier to reach.

> *Figure: Navigation bar and FAB are close to the bottom of a mobile app in a compact window.*
> *Caption: Place navigation elements near the bottom of a compact window so they’re easy to reach*

### Panes

Use a single pane in compact layouts.

> *Figure: The single pane consumes most of the area in a compact window.*
> *Caption: 1. Single-pane layouts work best for compact breakpoints*

### Spacing

Margins are 16dp from the leading and trailing edge of the window.

> *Figure: The left and right margins of a compact window pane are 16dp.*
> *Caption: In compact layouts, use 16dp margins*

### Special considerations

A compact layout will need to transition dynamically to a medium or expanded layout when:

- A foldable device is unfolded
- A mobile device is rotated from portrait to landscape
- A tablet exits split-screen mode
- A product is resized to be larger in multi-window mode
- A free-form window is resized

> *Figure: 2 mobile layouts showing a messaging app with a 1-pane list and an expanded navigation rail.*
> *Caption: Compact layouts should dynamically transition to larger layouts when a device is unfolded or rotated*

<a id="layout-breakpoints--medium"></a>

## Medium

Layouts for medium [breakpoints](#layout-breakpoints) are for **screen widths from 600dp to 839dp.**

> *Figure: A medium breakpoint with a video call app in full-screen mode.*
> *Caption: Single-pane layouts can focus attention on one action or view, such as a video call*

### Navigation

Place navigation components close to edges of the window where they’re easier to reach:

- Single-pane layouts: [Navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices.")
- Two-pane layouts: [Navigation bar](https://m3.material.io/components/navigation-bar "Navigation bars let people switch between UI views on smaller devices.")

The navigation rail can be hidden in secondary destinations as long as the primary destination can still be accessed using a back button.

> *Figure: The navigation area of a medium breakpoint is a vertical bar at the leading edge, beside a single pane.*
> *Caption: 1. Navigation area 2. Single pane*

### Panes

#### Single-pane layout

In a medium layout, a single pane is recommended because of limited screen width.

> *Figure: A single pane uses most of the space in a medium window.*
> *Caption: 1. A single-pane layout is recommended for medium breakpoints*

#### Two-pane layout

Limit use of two panes for content with lower information density, such as a settings screen.

Each pane in a two-pane layout should take up 50% of the window width. Avoid setting custom widths. A drag handle can be used to expand or collapse panes to be 100% of the window width.

> *Figure: 2-pane layout in a medium window. Both panes fit 50% of the window width by default.*
> *Caption: Two-pane layouts should use 50% widths for each pane by default*

When adding navigation to a two-pane layout, use a navigation bar. This allows the panes to fully use the available window width.

> *Figure: A navigation bar extends over 2 panes at the bottom of a medium window.*
> *Caption: Two-pane layout with: 1. Navigation bar*

### Spacing

Medium layouts have margins of 24dp.

The **spacer** (A spacer is the space between two panes. If panes can be resized, the spacer contains a drag handle.) between panes is also 24dp.

> *Figure: 2 pane layout with 24dp margins and 24dp space between panes.*
> *Caption: Use 24dp for margins and spacer in a medium layout*

### Special considerations

A medium layout will need to transition dynamically to a compact or expanded layout when:

- A foldable device is folded
- A tablet is rotated from portrait to landscape
- A product goes from full-screen to split-screen
- Multi-window mode is initiated
- A free-form window is resized

> *Figure: Email app with 2 panes at a medium breakpoint.*
> *Caption: Think of how a medium layout should change to a compact or expanded layout*

#### Reachability

For horizontal tablets and unfolded foldables, the top 25% of the screen is likely out of reach, unless the grip is adjusted. To accommodate device and hand sizes, limit the amount of interactions that are placed in the upper 25% of the screen.

> *Figure: The hard-to-reach top quarter of a medium breakpoint in landscape mode.*
> *Caption: 1. Limit interactions in the upper quarter of a screen, as they can be hard to reach*

Avoid placing essential interactive elements too close to the bottom edge of the screen. Some users, particularly those with larger hands, might struggle to reach this area.

Specify interactions in a layout with these ergonomic regions in mind:

1. Users can reach this area by extending their fingers, which makes it inconvenient
2. Users can reach this area comfortably
3. Reaching this area is challenging when holding the device

> *Figure: The 3 ergonomic regions of a medium breakpoint.*
> *Caption: Medium breakpoint ergonomic regions: 1. Inconvenient 2. Comfortable 3. Challenging*

<a id="layout-breakpoints--expanded"></a>

## Expanded

Layouts for expanded [breakpoints](#layout-breakpoints) are for **screen widths from 840dp to 1199dp.**

> *Figure: Supporting pane layout of a video app. The large, primary pane has the video, title, and actions. The secondary pane has queued videos.*
> *Caption: Two-pane layouts are often best for expanded breakpoints*

### Navigation

Place navigation components close to edges of the window where they’re easier to reach. Use a [navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices."), either collapsed or expanded.

The navigation rail can be hidden in secondary destinations as long as the primary destination can still be accessed using a back button.

For sorting, filtering, or secondary navigation, use tabs or other components directly in the pane.

> *Figure: The navigation area is a vertical bar at the left of the screen. To its right, the body pane fills the rest of the window.*
> *Caption: 1. Navigation area 2. Single pane*

### Panes

Use a single-pane or two-pane layout.

A two-pane layout is often best for expanded breakpoints. However, a single-pane layout can work when displaying visually- or information-dense content, such as videos.

> *Figure: A single pane covers most of the expanded screen except for the navigation area and margins.*
> *Caption: At an expanded breakpoint, reserve single-pane layouts for information-dense content*

When using a [fixed-and-flexible](#layout-scaffold--panes) layout, the fixed pane should have a width of 360dp by default.

> *Video: A 2-pane layout at an expanded breakpoint. The fixed pane starts at 360dp, then expands to a single-pane layout.*
> *Caption: In a fixed-and-flexible layout, the fixed pane is 360dp by default*

A [split-pane layout](#layout-scaffold--panes) uses two flexible panes and visually centers the spacer by default.

> *Video: A nav rail and a pane fill 50% of the window. A second pane fills the remaining 50%.*
> *Caption: The navigation and first pane are 50% of the window width to keep the spacer visually centered*

### Spacing

Expanded layouts have a leading and trailing margin of 24dp.

The spacer between panes is 24dp.

> *Figure: 2 pane layout with 24dp margins and 24dp space between panes.*
> *Caption: Use 24dp for margins and spacer in an expanded layout*

### Special considerations

An expanded layout will need to transition dynamically to a compact or medium layout when:

- A foldable device is folded
- A tablet is rotated from landscape to portrait
- The app goes from full-screen to split-screen
- Multi-window mode is initiated
- A free-form window is resized

> *Video: Email app moves from 2-pane expanded layout to medium to 1-pane small layout.*
> *Caption: Consider how an expanded layout should change at medium and compact breakpoints*

<a id="layout-breakpoints--large-extra-large"></a>

## Large & extra-large

These breakpoints are most useful for creating web experiences tailored to laptop and desktop devices. Some products may not need large and extra-large breakpoints. Consider your platform’s conventions and users when making decisions on which breakpoints to design for.

- Layouts for large [breakpoints](#layout-breakpoints) are for screen widths **from 1200dp to 1599dp**
- Layouts for extra-large breakpoints are for screen widths of **1600dp and larger**

> *Figure: Large window with a video app in 2 pane layout.*
> *Caption: A two-pane layout is recommended for large and extra-large breakpoints*

### Navigation

Use a [navigation rail](https://m3.material.io/components/navigation-rail "Navigation rails let people switch between UI views on mid-sized devices."), either collapsed or expanded, depending on the amount of content.

For sorting, filtering, or secondary navigation, use tabs or other components directly in the pane.

> *Figure: Large web browser with a small navigation area on the leading edge with 1 pane filling the rest of the window.*
> *Caption: 1. Collapsed navigation area 2. Single-pane layout*

An expanded navigation rail is best suited for extra-large windows, where there's still plenty of room for content. Consider collapsing the navigation rail when space is needed, or when on pages deeper in the page hierarchy.

> *Figure: Extra-large web browser with an expanded navigation area and 1 pane filling the rest of the window.*
> *Caption: 1. Expanded navigation area 2. Single-pane layout*

### Panes

A two-pane layout is often best for large and extra-large breakpoints.

However, a single-pane layout can work when displaying visually- or information-dense content, such as videos.

> *Figure: The single pane covers most of a large screen except for the navigation area and margins.*
> *Caption: Only use a single-pane layout for dense content or media*

When using a [fixed-and-flexible](#layout-scaffold--panes) layout, the fixed pane should have a width of 412dp by default.

> *Figure: A 2-pane layout with 1 pane fixed at 412dp.*
> *Caption: Fixed panes should be 412dp in large and extra-large layouts*

When using a [split-pane layout](#layout-scaffold--panes), the spacer should be visually centered by default, even when using an expanded navigation rail.

> *Figure: An expanded nav rail and the first pane take up 50% of the window, and the second pane takes up 50%.*
> *Caption: In split-pane layouts, navigation components shrink the leading pane, so the spacer remains centered*

### Additional panes

The extra-large breakpoint supports using a [standard side sheet](https://m3.material.io/components/side-sheets "Standard side sheets display content without blocking access to the screen’s primary content, such as an audio player at the side of a music app. They're often used in medium and expanded window sizes like tablet or desktop.") as a third pane. When the side sheet is present, the navigation rail can remain visible, collapse, or hide completely. Don't use more than three panes.

Note: Fixed panes in this window size are recommended to be 412dp, but side sheets have a default maximum width of 400dp.

> *Figure: Extra-large window with 2 panes and a side sheet acting as a third pane.*
> *Caption: 1. Standard side sheet (third pane)*

### Spacing

Large and extra-large layouts have a leading and trailing margin of 24dp.

The **spacer** (A spacer is the space between two panes. If panes can be resized, the spacer contains a drag handle.) between panes is 24dp.

> *Figure: 2 pane layout with 24dp margins and 24dp space between panes.*
> *Caption: Use 24dp for margins and spacers in large and extra-large layouts*

### Special considerations

Large and extra-large layouts will need to transition dynamically to a smaller layout when:

- The app goes from full-screen to split-screen
- Multi-window mode is initiated
- A free-form window is resized

Pay attention to typographic elements such as line length to ensure readability on large and extra-large layouts.

> *Figure: An email app with 2 panes in a large layout.*
> *Caption: Consider how a large layout should change at smaller breakpoints*

---

<a id="layout-bidirectionality-rtl"></a>

# 25. Layout: Bidirectionality & RTL

*Design products that adapt to languages that read right-to-left (RTL)*

[Over 2 billion people](https://www.w3.org/International/questions/qa-scripts.en.html) read and write in right-to-left (RTL) languages like Arabic, Hebrew, Farsi, and Urdu. Layouts should support both left-to-right (LTR) and RTL languages through mirroring and other best practices to ensure content is easy for global audiences to understand and navigate. Consider the holistic experience including [global writing](#content-design-global-writing--overview), localizing voice and [design principles for culturally appropriate icons](https://m3.material.io/styles/icons#5f0e344b-17f8-4b91-b0e4-45671b9900f4).

Material's components are built to support RTL, such as naming elements and tokens as "leading" and "trailing." However, extra configuration may be needed to achieve specific RTL situations.

## Mirroring

When a layout is changed from LTR to RTL (or vice-versa), or flipped horizontally, it’s often called mirroring. UI elements and text that typically appear on the left in LTR aligns to the right. Reading flow starts from the top right corner, instead of the top left.

Not all elements mirror with RTL languages. For example, graphs and charts maintain a LTR directionality for Persian and Urdu.

> *Figure: Layout in LTR and mirrored for RTL language.*
> *Caption: A mirrored layout in an RTL language reverses the alignment and ordering of elements*

## Text rendering

Correct text rendering is foundational for a great user experience, and it’s critical for readability and usability. Text rendering has two parts:

1. Alignment: How the edges of the text box are placed alongside other elements
2. Directionality: How text and other elements flow within a text box, like left-to-right or right-to-left

In RTL languages, text is usually right-aligned, and elements flow from right-to-left.

Common issues with RTL language rendering are text entry, cursor position, punctuation, phone numbers, and URLs.

Improperly rendering text in RTL languages can create cognitive overload and negatively impact user sentiment and trust.

> *Figure: Text field incorrectly displaying the word order of an email address and cursor placement.*
> *Caption: Don't reverse the order of the email username and domain (@google.com). The domain should always be to the right of the username. Usernames can still be written RTL, with the cursor moving to the left. Note: This example isn’t translated to illustrate a common issue with text rendering.*

> *Figure: Dialog window incorrectly displaying word order decreasing readability.*
> *Caption: Don’t apply LTR directionality to RTL content, because it may scramble word order. To ensure readability across all languages, the content should have both RTL alignment and directionality. Note: This example isn’t translated to illustrate a common issue with text rendering.*

## Icons & symbols

In RTL languages, directional UI icons, like back and forward, should be mirrored. However, in Hebrew, timelines and media controls on a page should retain left-to-right directionality.

The meaning of icons and symbols can vary significantly across cultures. For additional guidance, refer to [design principles for icons](https://m3.material.io/styles/icons#5f0e344b-17f8-4b91-b0e4-45671b9900f4).

> *Figure: Back and forward icons in LTR and RTL.*
> *Caption: Back and foward icons are mirrored in RTL*

> *Figure: Send and question mark icons in LTR and RTL.*
> *Caption: Send buttons are mirrored in RTL. Help icons are mirrored in some RTL languages, like Urdu and Persian.*

## Time

Linear representations of time are often mirrored in RTL language experiences.

Linear progress indicators should move from right to left for most RTL languages, except Hebrew where it should remain LTR.

Circular representations of time remain the same.

> *Figure: RTL linear progress indicator filling from right to left and circular progress indicator filling clockwise.*
> *Caption: 1. RTL linear progress indicator starts to fill progress from the right 2. Circular progress indicators move clockwise*

### Media players

Media controls for video or audio players are always LTR.

> *Figure: Media player with control and progress in LTR and all other content is RTL.*
> *Caption: In Urdu, controls and progress for media and a podcast title are shown in LTR, while all other content is RTL*

### Clocks

For RTL languages, the directionality of time remains LTR, and clocks still turn clockwise. However, the AM/PM symbols for 12h clocks should be placed to the left. The 24-hour clock is often used in countries where the primary language isn’t English.

Clock icons, circular refresh icons, and progress indicators with arrows pointing clockwise shouldn’t be mirrored.

> *Figure: 24-hour clock in RTL.*
> *Caption: 24-hour clocks in RTL move clockwise, but mirror elements such as buttons*

> *Figure: 12-hour clock in RTL.*
> *Caption: 12-hour clocks in RTL move clockwise, but mirror UI elements such as AM/PM and buttons*

## Canonical layout examples

### List-detail

The [list-detail layout](#layout-canonical-examples--list-detail):

- Is a single-pane at compact [breakpoints](#layout-breakpoints), switching between list and detail views
- Divides the window into two side-by-side panes on large screens
- Is mirrored in RTL

> *Figure: RTL list layout on mobile.*
> *Caption: List-detail mirrored for RTL, where text and other elements are aligned to the right and flow from right to left*

### Feed

Use a [feed layout](#layout-canonical-examples--feed) to arrange content elements like cards in a configurable grid for quick, convenient viewing of a large amount of content. The feed layout is mirrored in RTL.

> *Figure: RTL feed layout.*
> *Caption: Feed layout mirrored for RTL, where the order of text, grid, and other elements align to the right and flow from right to left*

### Supporting pane

Use the [supporting pane layout](#layout-canonical-examples--supporting-pane) to organize content into primary and secondary display areas. The supporting pane layout is mirrored in RTL.

> *Figure: RTL supporting pane in an RTL language.*
> *Caption: Supporting pane to the left of the primary content. Text and other elements within the pane are aligned to the right and flow from right to left.*

## Component examples

### Badges

Change the position and alignment of [badges](https://m3.material.io/components/badges) for RTL languages.

> *Figure: Small badge on the top left of a folder icon.*
> *Caption: Small badge appears on the top left of the icon*

> *Figure: Large badge on the top left of an image icon.*
> *Caption: Large badge appears on the top left of the icon*

### Toolbars

[Toolbars](https://m3.material.io/components/toolbars) provide actions related to the current page. For RTL languages, mirror the order of the tools.

> *Figure: RTL floating toolbar.*
> *Caption: Mirrored floating toolbar, where the FAB appears on the left*

### App bars

[App bars](https://m3.material.io/components/app-bars) are placed at the top of the screen to help people navigate through a product:

- Mirror an app bar’s layout in RTL
- Flip appropriate icons, such as arrows

> *Figure: 4 app bars in RTL.*
> *Caption: 1. RTL center-aligned, small app bars 2. RTL medium, flexible app bar 3. RTL large, flexible app bar*

### Navigation rail

The [navigation rail](https://m3.material.io/components/navigation-rail) is placed on the leading edge of the screen, on the left side for LTR, and on the right for RTL.

> *Figure: Nav rail on the right side for an RTL language, and left side for LTR.*
> *Caption: Based on the language, a navigation rail is set on a screen’s leading edge: - Right side for RTL languages - Left side for LTR languages*

### Expanded navigation rail

Expanded navigation rails that open from the side are always placed on the leading edge of the screen, on the left for LTR languages, and on the right for RTL.

> *Figure: RTL expanded navigation rail, including mirrored icons.*
> *Caption: RTL expanded navigation rails open from the leading edge and should include mirrored icons*

### Text fields

Icons in [text fields](https://m3.material.io/components/text-fields#5c8a5f07-b1a5-455f-bf76-7ff0d724f6b0) are optional. Leading and trailing icons change their position based on LTR or RTL contexts.

> *Figure: Text fields in RTL with leading and trailing icons.*
> *Caption: Icons, symbols, and label text for RTL: 1. Icon signifier 2. Valid or error icon 3. Clear icon 4. Voice input icon 5. Dropdown icon 6. Image*

### Chips

The leading icon of input chips can be an icon, logo, or circular image.

The trailing icon is always aligned to the end side of the container. It’s placed on the right for LTR and on the left for RTL.

> *Figure: Filter chips with checkmark icons in RTL layout.*
> *Caption: Filter chips shown in an RTL layout. Note: This example is not translated to help illustrate mirroring.*

## Swipe gestures

Gestures are the ways people interact with UI elements using touch or body motion.

People can navigate horizontally between peer views like tabs and to complete actions.

RTL swiping and gestures should mirror their counterparts in LTR. If a product includes a delete icon revealed when swiped from the right for LTR languages, the same should be possible on the left for RTL languages.

> *Figure: RTL list layout with swipe gesture revealing additional actions.*
> *Caption: Swiping reveals additional action in RTL list layout*

On Android, [predictive back](https://github.com/material-components/material-components-android/blob/master/docs/foundations/PredictiveBack.md) allows people to swipe left or right on the screen to go back or dismiss modal components.

RTL predictive back features should mirror those found in a LTR context.

> *Video: Back swipe for RTL languages. The back swipe on a bottom sheet takes person back to previous screen of a photo feed.*
> *Caption: The predictive back gesture should adjust for RTL languages*

---

<a id="layout-canonical-examples"></a>

# 26. Layout: Canonical examples

*Canonical layout examples are designs for common screen layouts across all breakpoints*

<a id="layout-canonical-examples--overview"></a>

## Overview

Canonical layout examples demonstrate how to implement the layout [scaffold](#layout-scaffold). They’re also available in code to provide a strong starting point for your product.

Each layout example considers common use cases and components to address expectations and user needs for how products adapt across [breakpoints](#layout-breakpoints) (previously window size classes).

> *Figure: A messaging app on desktop mapping bar, rail, and pane regions.*
> *Caption: A layout scaffold can include bar, rail, and pane regions*

### Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [M3 Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Jetpack Compose: Canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) | Available |
| [Android Views (MDC-Android): Canonical layouts](https://github.com/android/user-interface-samples/tree/main/CanonicalLayouts) | Available |  |

### Examples

There are three canonical layout examples: feed, list-detail, and supporting pane. Each example has configurations for compact, medium, and expanded breakpoints.

Use these canonical examples as a starting point to create layouts for a product.

#### Feed

Use a feed layout to arrange elements like cards in a configurable grid for a quick, convenient view of a large amount of content.

[More on feed layouts](#layout-canonical-examples--feed)

> *Figure: A course list in a feed layout at a medium breakpoint. 8 cards in a single pane, with bar above and leading rail.*

#### List-detail

Use a list-detail layout to display explorable lists of items alongside each item’s details. This layout divides the window into two side-by-side panes.

[More on list-detail layouts](#layout-canonical-examples--list-detail)

> *Figure: List-detail layout of a messaging app. Pane 1 lists all conversations. Pane 2 shows the selected message.*

#### Supporting pane

Use a supporting pane layout to organize content into primary and secondary sections:

- Primary display area: Contains the main content and occupies the majority of the window (typically about two-thirds)
- Secondary display area: Presents supporting content in a panel that takes up the remainder of the space

[More on supporting pane layouts](#layout-canonical-examples--supporting-pane)

> *Figure: Supporting pane layout. The primary pane shows course details. The secondary pane lists “Lessons in this course”.*

### Advanced custom layouts

To create a custom layout, build on top of canonical layouts or layer [scaffold](#layout-scaffold) elements.

#### Layering

Use the [levitate](#layout-scaffold--panes) adaptive strategy to create a layered layout. Layering panes above other content can create a focused, task-oriented experience such as:

- Reviewing a shopping basket
- Responding to comments
- Creating a calendar event

> *Figure: Custom layout. A shopping basket floats above a clothing product page.*
> *Caption: Layering panes helps people focus on a specific task*

<a id="layout-canonical-examples--feed"></a>

## Feed

A feed layout uses a grid composition to enable quick content browsing and discovery. Key use cases include news, photos, and social media.

> *Figure: Education app using a feed layout.*
> *Caption: Feed layouts help people quickly browse and discover content*

### Usage

Use a feed layout to show different pieces of content through cards and lists.

Feeds support displays of almost any size as grids can adapt from single to multi-column.

> *Figure: An education app has 2 columns on mobile, and 4 columns on a tablet.*
> *Caption: Feed layouts can adapt the number of columns across breakpoints*

### Dividing space

A feed composition is flexible enough to allow for content with varying proportions and sizing.

> *Figure: Feed layout in a medium window with 2 panes. 1 pane has 2 columns of small cards and the other has 1 large card.*
> *Caption: Feeds can organize content of different sizes, like using small and large cards*

Use size and position to establish relationships among content elements.

Feed items should reflow when the amount of available space changes like:

- Rotating or unfolding a device
- Entering multi-window mode

The order of items is determined by their position.

[More on adaptive design for cards](https://m3.material.io/components/cards#99e8d17d-5bde-4bb9-8784-0ca403325b10)

> *Figure: Lead article image is prominent in a 2-pane news feed.*
> *Caption: Feed items can change size to group content*

### Across breakpoints

#### Compact

A feed layout should stack vertically, like a list of cards with individual items filling the width of the pane.

> *Figure: Cards in 2 feed layouts, compact and expanded.*
> *Caption: In compact windows, the cards in a feed stack vertically, filling the full width: 1. Compact breakpoint 2. Expanded breakpoint*

#### Medium

A feed layout can support components with different widths and be split across multiple columns.

> *Figure: In a medium window, 4 equal-width columns of cards in a feed layout.*
> *Caption: Feed layouts can add columns in a medium window*

#### Expanded, large, & extra-large

A feed layout can support components with different widths and be split across multiple columns. The number of columns should usually increase at expanded breakpoints.

> *Figure: Expanded window has wider columns than a compact window.*
> *Caption: Column width can increase at larger breakpoints*

<a id="layout-canonical-examples--list-detail"></a>

## List-detail

Many layouts can be split into a list view and a detail view.

Key use cases for this layout include parent-child pairings of information like:

- Text message + conversation
- File browser + open folder
- Musical artist + album detail
- Settings + category detail
- Email inbox + selected email

> *Figure: An email app in a list-detail layout at a medium breakpoint.*
> *Caption: 1. List 2. Detail*

### Usage

Use the list-detail layout for quickly accessing details of an item from a long list of content.

Examples include:

- Showing a series of conversations and a text message
- Browsing files and seeing their details
- Browsing multiple albums and seeing individual track information

> *Figure: Several stacked cards make up the list area on the left pane, while the detail area is a single section on the right pane.*
> *Caption: Simplified diagram of: 1. List area 2. Detail area*

#### Dividing space

> *Figure: Compact windows have 1 pane, while medium and expanded windows can have 2 panes for list-detailed views.*
> *Caption: The most basic list-detail views for compact, medium, and expanded layouts*

A list-detail layout uses two panes. Depending on the breakpoint, the two panes may appear together in the same layout or across separate layouts.

List-detail layouts use the same pane guidance as all single and two-pane layouts, including special behavior for foldables.

| **Breakpoint (dp)** | **Visible panes** |
| --- | --- |
| Compact (0-599) | 1 pane |
| Medium (600-839) | 1 (recommended) or 2 panes |
| Expanded (840+) | 2 panes |
| Large (1200-1599) | 2 panes |
| Extra-large (1600+) | 2 panes |

### Across breakpoints

#### Compact

- Use a single-pane layout
- Only one view is visible at a time, either list or detail

> *Figure: Single-pane layout on 3 devices at compact breakpoints.*
> *Caption: 1. Phone in portrait orientation 2. Closed foldable 3. Tablet in split-screen mode*

#### Medium

- Use a single-pane layout for information-dense content or deep focus

> *Figure: Single-pane layout on a foldable open flat and a tablet in portrait orientation.*
> *Caption: 1. Foldable open flat 2. Tablet in portrait orientation*

- Use a two-pane layout to browse collections and switch between items quickly
- To maximize horizontal space for two-pane layouts, use a bottom [navigation bar](https://m3.material.io/google-material-3/pages/navigation-bar/overview "Navigation bars let people switch between UI views on smaller devices.") or modal [navigation rail](https://m3.material.io/google-material-3/pages/navigation-rail/overview "Navigation rails let people switch between UI views on mid-sized devices.")

> *Figure: 2-pane layout on a foldable open flat and a tablet in portrait orientation.*
> *Caption: 1. Foldable open flat 2. Tablet in portrait orientation*

#### Expanded, large, & extra-large

- Use a two-pane layout

> *Figure: 2-pane layout on a phone and tablet, both in landscape orientation.*
> *Caption: 1. Phone in landscape orientation 2. Tablet in landscape orientation*

### Behavior

#### Single vs two-pane

- Back button: Appears in detail view only for single-pane layouts
- Selected state: Appears only in list view for two-pane layouts
- Visual focus: Use [explicit and implicit grouping](#layout-grids-spacing--spacing) to direct focus in two-pane layouts

> *Figure: A 2-pane layout shows a selected list item. A single-pane layout uses a Back button to return to the list.*
> *Caption: 1. Use a selection state in two-pane layouts only 2. Use a back button in single-pane layouts only*

#### Transitioning between layouts

The amount of available space is dynamic and changes based on how someone uses a device, such as rotating or unfolding it, or entering multi-window mode.

> *Video: Device rotating from landscape to portrait mode, reducing layout panes from 2 to 1.*
> *Caption: A two-pane layout adapts to a single-pane layout when a device rotates from an expanded to medium breakpoint*

##### No selected list item

A single-pane layout shows a list view, while a two-pane layout shows placeholder content in the detail pane.

In some cases, such as multi-select, the most recently used pane should stay visible when switching to single-pane layout.

> *Video: No item selected on a folded device. When unfolded, the detail pane is empty.*
> *Caption: If no item is selected when a foldable opens, the detail pane displays an empty state*

##### Selected list item

When switching from a single- to two-pane layout, both panes should be shown and the selected item’s details are visible.

When going from a two- to single-pane layout, the view depends on the product:

- The detail pane should typically show in a single-pane layout, and an app bar appears
- If the product supports selection without deep navigation, like multi-select, the list view can show with the item selected
- Consistency is key: If a layout showed the list view previously, it should return to that view when returning to a single pane

> *Video: Item selected on a folded device. When unfolded, the detail view shows the item.*
> *Caption: If an item is selected when a foldable opens, the detail pane shows that item*

> *Video: Item selected on an unfolded device. When folded, only the detail view shows.*
> *Caption: When a foldable closes with an item selected, the single pane shows the detail view*

##### Persistent states

In most cases, a state should be saved when navigating between detail views. This includes read and unread content.

> *Video: Scroll position is kept after folding or unfolding the device.*
> *Caption: Detail views should retain their scroll position when navigating to other items*

<a id="layout-canonical-examples--supporting-pane"></a>

## Supporting pane

The supporting pane layout organizes content into primary and secondary areas.

The primary area contains the main content and occupies the majority of the space. The secondary area contains supporting content.

Key use cases for supporting pane layouts include:

- Productivity
- Document editing and commenting
- Content and media browsing

> *Figure: A video app has the main content in the primary area and “up next” content is listed in the secondary area.*
> *Caption: Supporting pane layouts organize content into primary and secondary areas*

### Usage

Use the supporting pane layout when the secondary content is only meaningful in relation to the primary content.

For content with a parent-child relationship, use a [list-detail layout](https://m3.material.io/m3/pages/canonical-layouts/list-detail/) instead.

> *Figure: The supporting pane has vertically stacked cards.*
> *Caption: Supporting panes provide contextual info for the primary area*

### Dividing space

The window is divided between a focus pane and a supporting pane.

Depending on the breakpoint, the supporting pane may appear below or beside the focus pane.

> *Figure: The cards of a supporting pane scroll horizontally across the bottom of the screen.*
> *Caption: Supporting panes can appear beside or below the primary area*

| Supporting pane placement | Pane width | Breakpoint |
| --- | --- | --- |
| Below | Flexible | Compact or Medium |
| Leading or trailing | Fixed (360 dp) | Expanded |

### Across breakpoints

#### Compact

The supporting pane should appear below the focus pane.

A bottom sheet can be useful for keeping focus on the primary pane while providing access to supporting information.

> *Figure: 2 layouts showing bottom sheets at a compact breakpoint.*
> *Caption: Bottom sheets can provide supporting information in compact windows*

#### Medium

The supporting pane should appear below the focus pane.

> *Figure: 3 cards in a supporting pane are horizontal across the bottom of a tablet.*
> *Caption: Supporting panes appear below the focus pane in medium windows*

#### Expanded

The supporting pane should appear on the leading or trailing side of the focus pane.

> *Figure: The supporting pane is to the right of the primary focus pane on 2 screens.*
> *Caption: Supporting panes appear beside the focus pane in expanded windows*

---

<a id="usability"></a>

# 27. Usability

*Usability focuses on making products intuitive and easy to understand for everyone*

<a id="usability--overview"></a>

## Overview

### Key takeaways

- Emphasize key actions to create effective visual hierarchy
- Leverage [expressive design tactics](https://m3.material.io/blog/building-with-m3-expressive#what-rsquo-s-in-the-update) to improve usability
- Don't overwhelm the user with too much visual information
- Test and iterate to validate designs

Usability helps create digital products that are easy to use and engaging. By leveraging M3 Expressive [design tactics](https://m3.material.io/blog/building-with-m3-expressive#what-rsquo-s-in-the-update) like containment, size, shape, color, and typography, designers can guide users through experiences and emphasize key actions to create intuitive, usable products.

### What is usability?

The [Nielsen Norman Group](https://www.nngroup.com/articles/usability-101-introduction-to-usability/) defines usability by how effectively users interact with a product through five aspects:

| Aspect | Definition |
| --- | --- |
| Efficiency | Users can efficiently complete tasks and goals |
| Errors | Proper design reduces the likelihood of mistakes, and users can easily correct any errors that do occur |
| Learnability | New users learn to use the product and complete tasks easily, even if it’s the first time they’re using it |
| Memorability | When users come back to a product, they remember how to use it |
| Satisfaction | Users are satisfied with the designed experience |

#### How is usability different from accessibility?

**Accessibility** focuses on making products accessible for people with disabilities. Accessible experiences are perceivable, operable, understandable and robust, and support people who use assistive technology. [More on accessibility](#accessibility-overview--principles)

**Usability** focuses on making products intuitive and easy to understand for everyone.

### Usability design tactics

There are many ways to design for usability; not all design tactics need to be combined at the same time. An effective combination of design tactics can:

- Make a product easily understood, learnable, and memorable
- Help people quickly identify what do to next
- Minimize distractions to focus on the task

Start by creating a strong visual hierarchy to emphasize important information by using color, size, spacing, placement, containment, and other [tactics](https://m3.material.io/blog/building-with-m3-expressive#what-rsquo-s-in-the-update). Then add unique emphasis to celebrate success or progress, by adding illustrations, scale, shapes, and shape morph.

#### Color & color contrast

Use eye-catching primary and secondary colors to create hierarchy and emphasize key actions. Instead of similar colors, try using contrasting colors, like purple and green. Colors should always follow [basic accessibility guidelines](#accessibility-designing--color-contrast).

Tip: Material Design’s dynamic [color roles](https://m3.material.io/styles/color/roles) automatically create color palettes with proper emphasis and accessible contrast ratios.

More on [Color](https://m3.material.io/styles/color/system/overview?utm_source=homepage&utm_medium=referral&utm_campaign=IO25) & [color contrast](#accessibility-designing--color-contrast)

> *Figure: Light purple, dark purple, yellow and dark green colors on a light purple background*

#### Containment & grouping content

Group related elements in subtle containers to make them easier to understand. Break content into manageable sections using containment, [spacing](#layout-grids-spacing--spacing), and headings.

> *Figure: Four different rectangular shapes with round or rounded corners*

#### [Motion](https://m3.material.io/styles/motion/overview)

Motion emphasizes key moments or unique experiences. However, use it sparingly since motion can be distracting.

> *Video: The flower expands and contracts*

#### Shape & shape morph

The [Material shape library](https://m3.material.io/styles/shape#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf) has 35 shapes to apply to designs. Shapes are often used to mask imagery or fill empty space.

Shape:

- Adds emphasis and delight
- Guides focus
- Differentiates containers, buttons and animations
- Signals interaction
- Sets emotional tone

Every shape can morph into another in the set. Shape morph is also applied when interacting with components like [buttons](https://m3.material.io/components/buttons#e9ec15a7-7a8d-41f9-81d1-541c2dc33643). Shape morph:

- Communicates interaction states, like selected, tap, swipe, scroll, release, long press
- Emphasize actions in progress

More on [shape](https://m3.material.io/styles/shape#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf) & [shape morph](https://m3.material.io/styles/shape)

> *Figure: Five shapes from the Material Shape set*

#### Size

The size and scale of elements shows their level of importance. The most important action or the main call to action (CTA) should be the largest element.

Using larger sizes for key actions dramatically increases usability and makes products more efficient. Users are satisfied, they make fewer errors, and find the products to be more learnable.

> *Figure: Small, medium, and large soft burst*

#### Typography

Type can separate different hierarchies of information. More important information might use one font and less important or supplemental content might use another.

- The largest, most legible text on the screen could signal a primary action
- Smaller text signals secondary or tertiary action
- Group similar content by using the same font style

[More on typography](https://m3.material.io/styles/typography)

> *Figure: Different weights and width of letters*

### Design based on primary goals

Primary goals are the main tasks to use a product successfully, like starting a process or making decisions, so they need the strongest emphasis. Secondary and tertiary goals add to the experience of the product but aren’t required, like viewing statuses or settings. Identify primary, secondary, and tertiary goals by considering product needs and user satisfaction.

To guide people to the primary goal while ensuring that other goals are still discoverable, try:

- Creating a strong visual hierarchy with size, color, and other design tactics
- Simplifying to one primary task on each page, leveraging empty space to focus attention
- Making core actions recognizable and easily reachable, like using large buttons for the most frequent actions
- Designing a harmonious experience that is aesthetically pleasing and easy to understand
- Not using too many expressive tactics at the same time as they can be distracting

### Iterate

Test, iterate, and gather feedback early and often from a range of users and contexts to validate design choices and minimize errors. User testing offers valuable insights into how users perceive and interact with the usability of the product experience.

<a id="usability--applying-m3-expressive"></a>

## Applying M3 Expressive

### Aura: An example app showcasing usability with M3 Expressive

> *Figure: Four key screens of the breathing app.*
> *Caption: The four goals in the Aura breathing app: 1. Start a breathing session 2. Experience and complete a breathing session 3. View the breathing session results 4. Check progress towards personal goals*

Aura is a conceptual breathing app that illustrates how [Material 3 (M3) Expressive design tactics](https://m3.material.io/blog/building-with-m3-expressive#what-rsquo-s-in-the-update) can make an app more usable and draw the user’s attention to the most important actions. It’s used with a smart watch to measure heart rate. It was created based on the [eye tracking and focus group research](https://design.google/library/expressive-material-design-google-research) that played a key role in the creation of M3 Expressive. Research showed that participants were able to spot key UI elements up to **four times faster** in the M3 Expressive designs compared to other designs.

Examples include:

- Using scale, color, and containment to guide people to start a breathing session
- Using shape, color, and empty space to guide people to breathe slowly and with intention
- Minimizing cognitive load by using empty space and fewer actions, so people can stay focused on their breath
- Balancing primary tasks with supportive data to show progress and impact of a session

### Example 1: Start a breathing session

Starting the session is the primary goal when opening the app. Size, placement, color, and contrast guide the user to the **Start breathing** button. The button’s large size and low placement makes it easy to reach when holding a phone.

The **settings** use a secondary color to draw attention, but they’re not as emphasized as the button.

The **daily message** is the least emphasized, but uses large containment and type to draw attention.

Expressive components used:

- [Extra large button](https://m3.material.io/components/buttons)
- [Button groups](https://m3.material.io/components/button-groups)
- [Switch](https://m3.material.io/components/switch)
- [Navigation bar](https://m3.material.io/components/navigation-bar)

> *Figure: 3 elements of the landing page of a breathing app.*
> *Caption: App elements in order of emphasis: 1. The **Start breathing** button is the primary goal of the app 2. Breathing session settings 3. Daily welcome message*

#### Usability design tactics

|  |  |
| --- | --- |
| Color & contrast | The prominent dark purple **Start breathing** button (1) on a soft light purple background uses [Material primary color roles](https://m3.material.io/styles/color/roles) to create high contrast, making the button easy to find and remember. |
| Hierarchy | The main goal is to tap the large **Start breathing** button (1). The daily message (3) and settings (2) are in lighter colors and in subtle containers because they are supportive actions, but not required. |
| Placement | The button (1) is close to the bottom so it’s easy to reach. It’s the final, most prominent element in the vertical flow, naturally guiding the eye down the screen without competing with other content. |
| Shape | The rounded button form reinforces it as a distinct, touchable control. |
| Size | The button (1) is extra large to make it the most emphasized element on the screen. |
| Spacing | Generous spacing separates the button (1) from the message (3) and settings (2). |
| Typography | The button (1) has larger text to emphasize the primary action. |
| Visual harmony & hierarchy | The daily message is placed at the top in a soft blue container with medium sized text, setting a reflective tone without drawing too much focus.  The hierarchy guides the user from the daily message (3) to settings (2) and finally to the **Start breathing** button (1). |

### Example 2: Breathing session (inhale & exhale)

The guided breathing exercise is the [hero moment](https://m3.material.io/blog/building-with-m3-expressive). A large central flower expands and contracts, serving as the visual guide for each breath, while a countdown shows remaining seconds for inhaling, exhaling, and holding the breath.

The **pause** and **stop** buttons are less prominent than the flower to encourage people to focus on the session. The buttons are placed at the bottom so they’re easy to reach.

Expressive components and styles used:

- [Large buttons](https://m3.material.io/components/buttons) in a [button group](https://m3.material.io/components/button-groups)
- [Material shape library](https://m3.material.io/styles/shape#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf) (“flower” and “sunny”)
- [Emphasized typography](https://m3.material.io/styles/typography#c898d7e2-4833-440c-9dba-9a95c8f50ac9)

> *Video: A flower shape getting larger as a user inhales, and smaller as they exhale.*
> *Caption: The flower’s shape, size, and movement guide the user to inhale, exhale, and hold the breath.*

#### Usability design tactics

|  |  |
| --- | --- |
| Color & contrast | The vibrant yellow appears when inhaling to contrast the soft purple background and be obvious. |
| Motion | The flower expands and contracts to guide the pace of the breath. The motion uses[Material Spring Motion Tokens](https://figma.com/community/plugin/1397759704974764283/material-motion). |
| Placement | The **pause** and **stop** buttons are at the bottom, spaced away from the flower, but easy to reach. The navigation bar hides during the breathing journey. |
| Shape | The flower uses the “flower” and “sunny” [Material shapes](https://m3.material.io/styles/shape#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf) to draw attention and clearly stand apart from the simple **pause** and **stop** buttons. |
| Size | The size of the animating, breathing flower dominates the screen to draw attention. |
| Typography | The countdown numbers are very large in comparison to the **inhale**, **hold**, and **exhale** text to focus attention on the exercise. This provides strong visual contrast, while still keeping the instructions associated with the countdown. |

### Example 3: Breathing report

The breathing report comes after the breathing exercise. It’s the secondary goal in the app, not the primary hero moment, so it uses fewer design tactics to reduce cognitive load.

It draws attention to each data point on the page using shapes and decreasing size. The button is less emphasized than the **Start breathing** button on the landing page.

Expressive components and elements used:

- [Medium button](https://m3.material.io/components/buttons)
- [Material shape library](https://m3.material.io/styles/shape#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf)
- [Emphasized typography](https://m3.material.io/styles/typography#c898d7e2-4833-440c-9dba-9a95c8f50ac9)

> *Figure: The breathing report provides data (total breaths taken, exercise duration, heart rate/beats per minute (BPM), and breaths per minute) from the user’s breathing session.*
> *Caption: Shapes and smaller sizes emphasize key information and draw attention down the screen to the **Finish** button*

#### Usability design tactics

|  |  |
| --- | --- |
| Color & contrast | Dark text on the light flower shapes creates a strong contrast, making each metric easy to read at a glance.  The solid, dark purple **Finish** button stands out clearly against the light purple background, guiding users to the next step. |
| Placement | The metrics are spread out across the screen in a loose cluster, guiding the user from one to the next.  The **Finish** button is centered at the bottom so it’s easy to reach. |
| Shape | The metrics are inside Material flower shapes, making achievements stand out. The use of flower shapes make the design look consistent. |
| Size & typography | Key numbers like **18** and **3min** are larger and use emphasized styles, making it easy to scan the most important data. |
| Spacing & grouping | Ample spacing around each metric avoids clutter, while making the layout tide any scannable.  Playful Material shapes serve as clear containers, making the grouping feel lively. |

### Example 4: Check progress

The progress report is a tertiary goal in the app to track statistics and see progress over a monthly view. Since it’s not a primary goal or hero moment, it uses more subtle design tactics to make the app usable and draw more attention.

The key data is dark on a light background to draw attention, while the yellow shapes on the calendar highlight completed sessions.

Expressive components and elements used:

- [App bar](https://m3.material.io/components/app-bars)
- [Progress indicator](https://m3.material.io/components/progress-indicators)
- [Medium button](https://m3.material.io/components/buttons)
- [Navigation bar](https://m3.material.io/components/navigation-bar)
- [Material shape library](https://m3.material.io/styles/shape#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf)
- [Emphasized typography](https://m3.material.io/styles/typography#c898d7e2-4833-440c-9dba-9a95c8f50ac9)

> *Figure: A progress screen shows data in dark primary colors, then statuses in secondary yellow colors in a progress bar and calendar view.*
> *Caption: Large text and colorful completed sessions draw attention to the key progress information*

#### Usability design tactics

|  |  |
| --- | --- |
| Color & contrast | The data uses the **primary** role to be darker than all other elements and draw attention.  The yellow accents on the daily goal bar and calendar use the **secondary** roles to highlight progress. |
| Grouping & spacing | The metrics (days, breaths, and minutes) are grouped together. The equal vertical spacing between elements makes it easy to scan data. |
| Shape | The rounded Material flower shape on the highlighted days in the calendar makes data more expressive.  The flower shapes remind the user of the breathing exercise visualization. |
| Size | Custom-scaled numbers for key statistics such as days, breaths, and minutes are large enough to scan, but they don’t dominate the screen. |

### Testing & iteration improves the experience

By testing the experience with users, it’s easy to identify usability issues and address them. From version 1 to 2, the design shifts from cluttered to calm and simplified.

> *Figure: A button to start breathing followed by loosely-grouped settings for duration, sound, and haptics, all with their own styles.*
> *Caption: Version 1: No containment, similar sizes, and inconsistent colors*

> *Figure: A list of settings consistently styled followed by an extra large button to start breathing.*
> *Caption: Version 2: Neatly grouped settings, an extra large button, and consistent secondary color usage*

Version 1 loaded the screen with settings for duration, sound, and haptics all fighting for attention, creating unnecessary complexity. In Version 2, these options are neatly grouped as list items above the main action. The focus stays on starting the breathing session.

By carefully using hierarchy, containment, shape, and color, the final design is easier to follow and more intuitive. Exploring different design refinements can result in an experience that feels intuitive and easy for the user to follow.

### Best practices for applying usability design tactics

#### Use clear scale and placement

Avoid crowding the screen with too many large or equally prominent elements. Scale and placement create a clear focal point.

> *Figure: The aura app home page with similar-sized elements competing for attention.*
> *Caption: - All the elements were large and competed for attention - The visual hierarchy was unclear - The settings weren’t grouped together*

> *Figure: The aura app home page with a clear visual hierarchy and appropriate emphasis per element.*
> *Caption: - The large **Start breathing** button is a strong visual focal point - The supporting controls are clear, but less prominent than the **Start breathing** button*

#### Reinforce with consistent color roles

Use different color roles for actions and data to create a visual hierarchy that makes it simple for users to identify what they can do.

> *Figure: 3 color roles incorrectly used in the aura app.*
> *Caption: - The same color roles, primary (1, 2) and primary container (3), are used for all actions and data*

> *Figure: 3 color roles used in the aura app.*
> *Caption: - The primary color role (1) makes the button clear and prominent - The secondary color on selected settings (2) and secondary container color on the dates (3) contrast with the background and primary colors*

#### Create calm, balanced layouts

Use uniform shapes and sizes. Add space between shapes and data to make it simple to compare data. Create gentle visual rhythm by aligning elements in a consistent flow to support a serene, focused experience.

> *Figure: Breathing report statistics in containers that overlap each other.*
> *Caption: - The shapes have different forms and sizes - The shapes overlap*

> *Figure: Breathing reports statistics in containers neatly organized on the page.*
> *Caption: - There’s more even spacing between shapes - The shapes are uniform*

> *Video: Arrows, countdown numbers and text move along with the purple and yellow flower that opens and compresses.*
> *Caption: - The text shifts from very condensed (inhale) and expanded (exhale) while the large arrows animate at the same time as the moving flower*

> *Video: The purple and yellow flower expands and contracts, numbers appear for the exhale, hold and inhale*
> *Caption: - The text spacing is consistent so the user can focus on the flower’s pulsating and morphing shape guiding the pace of breathing*

---

<a id="material-a-z"></a>

# 28. Material A-Z

*Get to know the key terms and concepts behind Material, from A to Z*

## Glossary

### Adaptive design

A design approach in which the interface changes based on known user, device, or environmental conditions. Adaptive design in Material includes layout and component adaptations.

### App bar

A component that displays information and actions at the top of a screen. [Learn more about app bars](https://m3.material.io/components/app-bars)

### Banner

A component displaying a prominent message and related optional actions.

### Button

A component helping people initiate actions such as sending an email, sharing a document, or liking a post. [Learn more about buttons](https://m3.material.io/components/all-buttons)

### Bottom sheet

A component containing supplementary content that’s anchored to the bottom of the screen. [Learn more about bottom sheets](https://m3.material.io/components/bottom-sheets)

### Card

A component containing content and actions that relate information about a subject. [Learn more about cards](https://m3.material.io/m3/pages/cards/overview/)

### Checkbox

A component allowing users to select one or more items from a set. Checkboxes can turn an option on or off. [Learn more about checkboxes](https://m3.material.io/components/checkbox)

### Chip

A component for helping people enter information, make selections, filter content, or trigger actions. Chips can show multiple interactive elements together in the same area, such as a list of selectable movie times, or a series of email contacts. [Learn more about chips](https://m3.material.io/m3/pages/chips/overview/)

### Color: Baseline scheme

The **baseline scheme** refers to the group of selected tones that make up the default colors values used for light and dark themes.

### Color: Dynamic color

A customization feature in which a user-generated color scheme is mapped to an app’s color scheme.

Dynamic color is reflected in apps that accept user-generated schemes as inputs for color roles in an app. Dynamic color isn’t simply the output of the Material Theme Builder, or an algorithmic color scheme, but is the presence of a changeable color role that renders an app’s appearance dynamic in response to user input.

### Color: Extended color

A color specified (in addition to key colors) in order to fill color roles for custom schemes. Extended color is a category for idiosyncratic color roles and applications, such as brand expression or conventional (semantic) meanings.

### Color: Key color

A key color is not an extracted color–it’s a derivation of the source color. Key colors are a concept useful to understanding dynamic color, but are not used in code. The term describes any color that undergoes hue and chroma transformation of a source color. A key color is the basis for a tonal palette.

### Color: Scheme

Any mapping of color roles to specific tones from a tonal palette. Schemes consist of multiple color roles. A **dark scheme** informally describes a group of colors using the tones from a group of palettes that are mapped for a dark theme.

Note: A **light scheme** is not the same as a **light theme.***See theme.*

### Color: Source color

The single color that’s extracted to define all five key colors is called a source color. While it may not be needed in code, it’s a useful distinction for understanding that a dynamic color scheme has its root in one initiating color, AKA hue, chroma, and tone. **Key colors** are defined in relationship to the **source color’s** *hue*.

### Color: Tonal palette

A tonal palette comprises a 13-tone range that serves as the basis for mapping tones to specific roles. A tonal palette offers variations in tonality so that a color scheme automatically provides contrast and visual differentiation within any color group, such as primary.

### Color: Tone

A grouping of tones are colors with the same hue and chroma. Informally, tone means degrees of lightness.

**In code**: Tone.of(hex code).get(tone) or Tone.of(hue, chroma).get(tone)

**In design guidance**: “A change in a color’s tone can be used to distinguish interaction states or visual interest to component elements.”

### Color: User-generated schemes

An aspect of dynamic color that describes the colors derived and applied from an individual user’s wallpaper selection or Android preset colors.

### Condition

A signal that determines when and how an adaptive layout or component should adapt.

### Contrast

Difference between colors. For accessibility, contrast refers strictly to the difference in tone. A difference of 40 in tone guarantees a [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) contrast ratio ≥ 3.0; a difference of 50 in tone guarantees a contrast ratio ≥ 4.5.

### Customization

A modification made to a UI reflecting an app, OEM, or individual user's visual preferences and brand. Customization can focus on individual UI elements (for example, styling the color of a component or adding optional actions to a template), or it can be implemented globally (for example, applying a set of styles as a theme across the UI).

### Dark theme

A dark theme is a low-light UI that displays mostly dark surfaces.

### Data table

A component displaying sets of data across rows and columns.

### Date picker

A component that lets users select a date, or a range of dates. [Learn more about date pickers](https://m3.material.io/components/date-pickers)

### Design attribute

The style aspect that a design token or hard-coded value applies to, such as color or font.

### Design guidelines

Guidelines are descriptive written and illustrated docs that demonstrate usage and behavior mainly through examples. They're the long-form discussion of specs that help designers and developers with problem-solving and decision-making.

### Design specs

Specs are annotated designs and docs that specify the values and parameters that define a component or a feature’s coded capabilities.

### Design System Package (DSP)

An open-format folder structure created by Adobe to help teams share design system information across tools. [Learn more about the DSP format](https://github.com/AdobeXD/design-system-package-dsp)

### Design tokens

A design token represents a small, reusable design decision that’s part of a design system's visual style. Tokens replace static values with self-explanatory names. [Learn more on the design tokens page](#design-tokens--overview)

### Design tokens: Context

The set of conditions in which tokens can point to non-default values (for example, **dark theme, dense layout**).

### Design tokens: Role

A shortened version of the system token name (for example, **Secondary container color**; **Headline 1**).

### Design tokens: Types

- **Reference tokens**
: All available tokenized values. (for example, **md.ref.palette.secondary200**)
- **Component tokens**
: Component tokens define the design attributes of elements in a component, such as the color of a button container
- **System tokens**
: The choices or roles that make the system, from color to typography, elevation, and shape. (for example, **md.sys.color.secondary-container**)

### Design tokens: Value

The information defining a design attribute, either stored in a token or hard-coded.

### Dialog

A component providing important prompts in a user flow. They can require an action, communicate information, or help users accomplish a task. [Learn more about dialogs](https://m3.material.io/m3/pages/dialogs/overview/)

### Divider

A thin line that groups content in lists and layouts. [Learn more about dividers](https://m3.material.io/components/divider)

### Element

The part of the component that a token or value applies to, such as the container or label text.

### Extended FAB

A component for helping people take primary actions. They're wider than FABs to accommodate a text label and larger target area. [Learn more about extended FABs](https://m3.material.io/m3/pages/extended-fab/overview/)

### Floating action button (FAB)

A component representing the most important action on a screen. They put key actions within reach. [Learn more about FABs](https://m3.material.io/m3/pages/fab/overview/)

### HCT

HCT is an abbreviation of hue, chroma, tone. It’s the name of the color space that enables dynamic color. HCT is based on CAM16 **hue** and **chroma**; the L* construct for luminance from L*a*b* (CIELAB, 1976) is denoted as T for **tone**.

### Image list

A component displaying a collection of images in an organized grid.

### Libraries

Developer libraries supported by Material 3 include Android and Jetpack Compose, with in-progress support being developed for Flutter and Web.

### List

A component comprised of continuous, vertical indexes of text or images. [Learn more about lists](https://m3.material.io/components/lists)

### Material Components

Open-source UI elements created to help developers implement Material Design across Android, Flutter, and the web.

### Material Design

Material is an adaptable system of guidelines, components, and tools that support the best practices of user interface design. Backed by open-source code, Material streamlines collaboration between designers and developers, and helps teams quickly build beautiful products.

Material was launched in 2014 and has evolved over the years.

**Material Design 1** (M1): The first generation of Material Design, launched in 2014, is archived and accessible at: material.io/archive/guidelines.

**Material Design 2** (M2): The second generation of Material Design, launched in 2018, introduced Material Theming and code for Material Components.

**Material Design 3** (M3): The third generation of Material, launched in 2021, includes the Material You features like dynamic color.

- **Material You**
: The new Material visual style and set of features embracing the personal and expressive needs of individual users, part of Material Design 3

### Material Theming

The ability to systematically customize Material Design to better reflect your product’s brand.

While a scheme represents selections or a subset of a single style group, **theme** describes a set of multiple styles and attributes in combination. Themes adjust global styles to adjust for a given user context or preference, such as low light or high contrast. For example, **dark theme** describes design decisions beyond color since adjustments to elevation and state are also integral to expressing a dark UI effectively.

### Menu

A component that displays a list of choices on a temporary surface. [Learn more about menus](https://m3.material.io/components/menus)

### Mode

Binary setting provided by a system to help people use the device better. Examples: **Focus mode**, **airplane mode**, and **battery saver mode**.

### Navigation bar

A component offering a persistent and convenient way to switch between primary destinations in an app. [Learn more about navigation bars](https://m3.material.io/m3/pages/navigation-bar/overview/)

### Navigation drawer

A component providing ergonomic access to destinations in an app. [Learn more about navigation drawers](https://m3.material.io/m3/pages/navigation-drawer/)

### Navigation rail

A component providing access to primary destinations in apps when using tablet and desktop screens. [Learn more about navigation rails](https://m3.material.io/m3/pages/navigation-rail/overview/)

### Progress indicator

A component displaying an unspecified wait time or the length of a process. [Learn more about progress indicators](https://m3.material.io/components/progress-indicators)

### Orbiter

Floating UI elements that control the content within spatial panels.

### Pane

The building blocks of a layout. Content and actions are grouped into panes, which adapt the content to best fit the screen.

### Radio button

A component allowing users to select one option from a set. [Learn more about radio buttons](https://m3.material.io/components/radio-button)

### Role

Short nickname describing the purpose of a design token within a design system. Also known as slots. Examples: **On surface**; **Body 1**.

### Side sheet

A component containing supplementary content that’s anchored to the left or right edge of the screen.

### Slider

A component that allows users to make selections from a range of values.

### Snackbar

A component that provides brief messages about app processes at the bottom of the screen. [Learn more about snackbars](https://m3.material.io/m3/pages/snackbar/overview/)

### Spatial

Relates to the placement of UI in space through extended reality (XR).

### Style

One or more properties, typically customizable, that define an aspect of a UI's appearance, such as [color](https://m3.material.io/styles/color/system), [typography](https://m3.material.io/styles/typography), or shape.

### Switch

A component that toggles the state of a single item on or off. [Learn more about switches](https://m3.material.io/components/switch)

### Tab

A component used to organize content across different screens, data sets, and other interactions. [Learn more about tabs](https://m3.material.io/components/tabs)

### Text field

A component that lets users enter and edit text. [Learn more about text fields](https://m3.material.io/components/text-fields)

### Theme

A set of styles, such as color, elevation, and type, that can be applied globally to an app's UI components as a way to consistently adjust aspects of appearance in an app.

### Time picker

A component that helps users select and set a specific time. [Learn more about time pickers](https://m3.material.io/components/time-pickers)

### Toolbar

A component displaying navigation and key actions at the bottom of mobile screens. [Learn more about toolbar](https://m3.material.io/components/toolbars)

### Tooltip

A component that displays informative text when users hover over, focus on, or tap an element.

### XR

Extended reality includes UI viewed in virtual reality or in passthrough blended with the physical environment.

---
