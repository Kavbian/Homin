## Day Nr. 1 - June 15

- ✅ What I worked on today: I presented my idea and began shaping my backend structure
- 💡 Biggest learning: Should have started writing my project during semester, it's hard to recall how exactly to write the code
- ❌ Biggest mistake/blocker: Not having a very detailed plan for the whole project
- 📌 Notes for tomorrow: Check lectures/guides/SSC project

## Day Nr. 2 - June 16

- ✅ What I worked on today: I established the basic structure for the backend. Created the database and wrote schema.sql, drew a diagram, recalled some js syntax and have more detailed understanding of how my backend shoud look like
- 💡 Biggest learning: Diagram is usefull thing to keep in view to not get lost in code
- ❌ Biggest mistake/blocker: Some small problems with MySQL connection
- 📌 Notes for tomorrow: Continue working on models and start writing controllers

## Day Nr. 3 - June 17

- ✅ What I worked on today: I finished main models, controllers and started working on routes and how to protect them
- 💡 Biggest learning: Deeper understanding of MVC structure
- ❌ Biggest mistake/blocker: I missed some models and controllers
- 📌 Notes for tomorrow: Add routes and middlewares

## Day Nr. 4 - June 18

- ✅ What I worked on today: I wrote routes and middlewares, postman collection to check everything. Passed code review
- 💡 Biggest learning: Postman collections is really useful thing for testing
- ❌ Biggest mistake/blocker: Not polished function with some trash comments and not working functions
- 📌 Notes for tomorrow: Polish the code

## Day Nr. 5 - June 19

- ✅ What I worked on today: Some polishing
- 💡 Biggest learning: Comments realy help you understand your code later on
- ❌ Biggest mistake/blocker: Vague understangin of frontend structure
- 📌 Notes for tomorrow: Start recalling react...

## Day Nr. 6 - June 22

- ✅ What I worked on today: Recalled basic react functions and structure. Wrote login page
- 💡 Biggest learning: React components rerendering is pain in the ass...
- ❌ Biggest mistake/blocker: Connecting components was confusing at first
- 📌 Notes for tomorrow: Write register page and main dashboard

## Day Nr. 7 - June 23

- ✅ What I worked on today: Well... login page wasn't finished at all. Established login context, wrote register page
- 💡 Biggest learning: New hook - useContext
- ❌ Biggest mistake/blocker: I didn't know about this hook, and it's really useful :-)State was not updating correctly because of concurrent queries. It took me a long time to understand why.
- 📌 Notes for tomorrow: Learn more about other new hooks.

## Day Nr. 8 - June 24

- ✅ What I worked on today: And another one - useRef. Finished the dashboard
- 💡 Biggest learning: When queries are sent simultaneously, they might rewrite each other. You need to write a function inside the setState (like prev => prev + 1) so it takes the last relevant state
- ❌ Biggest mistake/blocker: So much work because of react rerendering
- 📌 Notes for tomorrow: Last day, need to write the actual game room

## Day Nr. 9 - June 25

- ✅ What I worked on today: It was a long day, wrote the game room (lobby + chat), voting system, simple profile page and create room page
- 💡 Biggest learning: I need more time...
- ❌ Biggest mistake/blocker: A lot of functions I had to rewrite and add them in the process because I didn't have a concrete structure and detailed plan when i worked on backend
- 📌 Notes for tomorrow: Final fixes and presentation

## Day Nr. 10 - June 26

- ✅ What I worked on today: Final presentation and last minor code fixes
- 💡 Biggest learning: Presenting isn't my strong side
- ❌ Biggest mistake/blocker: Time management
- 📌 Notes for tomorrow: I'm done

---

# Part 2: Final Personal Reflection

**🌟 What worked well for you during the CCL?**
I think the backend part worked well for me. I established the basic structure, created the database and drew a diagram of the DB. This helped me to understand the structure much better. Also, because I had a bit of experience with web programming, I felt confident in the beginning and writing controllers, models, and routes went mostly okay.

**🧩 What were your biggest challenges or struggles?**
The hardest part was definitely the frontend and new hooks in React, like Context and useRef. Also, it was very hard to work with useState because of concurrent queries. When queries are sent simultaneously, they can rewrite each other, so I had to learn how to write a function inside the setState so it will take the last relevant state of the variable. Another big struggle was not having a detailed plan. Because of this, I had to rewrite a lot of functions and add them in the process

**🔍 What did you manage to understand better during these two weeks?**
I managed to understand how full-stack applications work together. I learned how to deal with React state problems and how to use modern hooks like Context and useRef. Some libraries like socket.io that provide automatizatoin for sockets. I also realized why a detailed plan is so important before you start writing code

**🕳️ What do you still struggle with?**
Planning in advance, that's realy a lot of work, and you need to understand the full strcture of both backend and frontend and how to connect them. Now only on the general level but in more detail. You need to write the flow of the data to not rewrite parts of programm later

**🚀 Looking back to the start of the semester: Did you think you'd be able to build the app you delivered? Why or why not?**
I knew that I would be able to build an application like this because I already had a bit of experience with web programming. But it came out harder than I thought. The non-standard structure of React and new concepts made it much more difficult. But I am finaly done and it was valuable experience, i hope it'll help me find a job)
