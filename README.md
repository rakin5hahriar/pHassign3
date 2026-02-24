## Welcome To ( সহজ সরল সিম্পল ) Assignment - 4 


---
# 📅 Deadline For 60 marks: 23th February, 2026 (11:59 pm ⏱️)
# 📅 Deadline For 50 marks: 24th February, 2026 (11:59 pm ⏱️)
# 📅 Deadline For 30 marks: Any time after 24th February.


# Main Requirements

## Design Part

## Dashboard
- Website name and Create a dashboard like figma 
- The section should be responsive for mobile devices. It is totally up to you. 

## Available Jobs Section
- A title on the left side, jobs count on the right side 
- 3 different tab  below the section title 
- Minimum 8 cards with:
	- companyName
	- position
	- location
	- type
	- salary
	- description
	- 2 buttons: Interview, Rejected
- By default all the jobs data will show on All tab, and the Interview, Rejected tab will show “No jobs Available” message with a subtitle below and an icon/image on the above

- The section should be responsive for mobile devices. It is totally up to you.

--- 

## Functionalities Part
- Clicking on Interview button on the card 
    - will add the data on Interview tab 
    - add the status as Interview.
    - Will increase the the count of interview in Dashboard 

- Clicking on Rejected button on the card 
    - will add the data on Rejected tab 
    - add the status as Rejected.
    - Will increase the the count of Rejected in Dashboard

- Enable toggle between Interview and rejected button(you can select Rejected button after clicking on Interview, and Interview button after clicking on Rejected button). It will change the tab and dashboard count also. It will show tab wise jobs count on the right.

---

# Challenges Requirements
- Clicking on the delete button will remove that card from the UI, and the count will be deducted from the dashboard card and the main section.
- No lorem ipsum text on your website. At least 8 meaningful commits in your project.  

- Create a readme file and answer this question on your own. Don’t copy-paste from Google or any AI chatbot. 


## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

`getElementById` picks one element using its unique id. It returns a single element directly. `getElementsByClassName` takes a class name and returns a live HTMLCollection of all matching elements, meaning if the DOM changes the collection updates automatically. On the other hand, `querySelector` uses CSS selector syntax (like `.class`, `#id`, `div > p`) and returns only the first match. `querySelectorAll` also uses CSS selectors but returns all matches as a static NodeList which does not update when DOM changes. So basically getElementById is fastest for id lookups, getElementsByClassName gives live results for classes, and querySelector/querySelectorAll are more flexible because they accept any CSS selector.

### 2. How do you create and insert a new element into the DOM?

First we create the element using `document.createElement('tagName')` like `document.createElement('div')`. Then we can set its content using `textContent` or `innerHTML`, add classes with `classList.add()`, set attributes etc. After that, to put it in the page we use methods like `parentElement.appendChild(newElement)` which adds it at the end, or `parentElement.insertBefore(newElement, referenceElement)` to insert before a specific child. There is also `append()` which can add multiple nodes and text, and `prepend()` to add at the beginning.

### 3. What is Event Bubbling? And how does it work?

Event bubbling is the default behavior in the DOM where when an event happens on an element, it first runs the handler on that element, then on its parent, then on the parent's parent, and so on going upward until it reaches the document. So if I click a button inside a div inside body, the click event fires on button first, then div, then body, then html, then document. This is useful because we can catch events at a higher level instead of attaching listeners to every child element. We can stop bubbling using `event.stopPropagation()` if we dont want the event to go further up.

### 4. What is Event Delegation in JavaScript? Why is it useful?

Event delegation means instead of adding event listeners to each child element separately, we add one single listener to the parent element. Then when any child gets clicked (or any event fires), the event bubbles up to the parent where we catch it and check `event.target` to see which child was actually clicked. It is really useful because first it saves memory since we have fewer event listeners. Second, it works with dynamically added elements too - if we add new children later they automatically work because the listener is on the parent. In my project I could use it on the jobs container to handle all button clicks from one place.

### 5. What is the difference between preventDefault() and stopPropagation() methods?

`preventDefault()` stops the browser's default action for that event. For example clicking a link navigates to the href - calling preventDefault stops that navigation. Submitting a form reloads the page - preventDefault stops the reload. It does not stop the event from bubbling though. `stopPropagation()` is different - it stops the event from bubbling up to parent elements. So if a button inside a div both have click handlers, stopPropagation on the button handler prevents the div handler from firing. But it does not stop the default browser behavior. They solve different problems basically - one controls browser defaults, other controls event flow.

---


**Technology Stack:**
- HTML
- CSS (Vanilla)
- JavaScript (Vanilla)


--- 

## What to submit: 

1. GitHub Repository Link: https://github.com/rakin5hahriar/pHassign3.git
2. Live Site Link: 
