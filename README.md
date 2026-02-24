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
While getElementsByClassName yields a "live" HTML, getElementById yields a single element by its ID.gathering of every element that matches. questionSelector provides greater flexibility than the specific ID/class methods by retrieving the first element that matches any CSS selector. questionIn contrast to the live collection, SelectorAll returns a static NodeList of all matches that is unaffected by changes in the DOM.

### 2. How do you create and insert a new element into the DOM?

First, use document to create an element.createElement('tagName') and set properties such as classList or textContent to configure it. It can be added to the DOM using prepend() to put it at the beginning of a parent or appendChild() or append() to put it at the end. You can inject the element precisely where it needs to go by using insertBefore(newNode, referenceNode).


### 3. What is Event Bubbling? And how does it work?

An event that begins at a specific target element and "bubbles" up through its ancestors (parent, grandparent, etc.) in the DOM tree is known as event bubbling. When a button inside a <div> is clicked, for instance, the button's click event is triggered first, followed by the <div> and then the document. Higher-level components can respond to events occurring deep within their nested structure thanks to this flow.


### 4. What is Event Delegation in JavaScript? Why is it useful?

By attaching a single event listener to a parent element, you can manage events for all of its present and future children using the event delegation technique. by looking at the event.target, the parent can determine which particular child set off the incident and react appropriately. Because it uses less memory and manages dynamically added elements to the DOM automatically, this pattern is very effective.


### 5. What is the difference between preventDefault() and stopPropagation() methods?

`PreventDefault() halts the browser's default actions, like stopping a form from refreshing the page or a link from navigating. In order to keep parent event handlers from being triggered, stopPropagation() stops the event from "bubbling" up the DOM tree. In essence, one modifies the internal flow of the event through the DOM, while the other disables the browser's automatic response.



**Technology Stack:**
- HTML
- CSS (Vanilla)
- JavaScript (Vanilla)


--- 

## What to submit: 

1. GitHub Repository Link: https://github.com/rakin5hahriar/pHassign3.git
2. Live Site Link: 
