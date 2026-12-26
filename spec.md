# Tennis Tagging Reference Helper

The purpose of this tool is provide a basic webpage on which a user can enter some information about a shoe and be guided to giving it its proper categorization

## Functional Requirements

This needs to be hosted as a github page so that the link can posted as a QR code at the shoe sorting facility, where a sorter will scan the code and be brought immediately to the website. Since they are scanning it on their phone, the primary form factor will be for the mobile experience, working well on any browser.

When the user first enters the page, the UI will ask whether the has one or more unnacceptable conditions: Is it missing laces? Are the laces damaged? Does the shoe have any holes, rips, have soles that are badly worn, or significant staining on the top. Under this first question are the options "yes", "no", and "unsure". If the user selects "yes" or "unsure", a result message will immediately appear telling them to put the shoe in the "expert box".

If the user picks "no" then the UI will move them onto the second stage of the categorization. In this stage, the user is shown 2 input boxes: one for US shoe size and one for European shoe size. There should also be an option to click "Unreadable or missing tag". Like with the previous stage, if the user clicks this option, it should immediately show a result message telling them to put it in the "export box".

The page should ensure the user understands where to find these sizes. Make it clear that the user is looking for the "EU" or "EUR" or "FR" shoe size label. They should ignore size labels for JA, UK, and CM.

If the user only enters one of the sizes, the system double checks if the other size is missing. If it is, a result message tells them to take it to the export box.

If the user enters a fraction in the input box, it should be converted to a decimal upon submission. 1/2 becomes a .5. All other fractions or decimal values round up or down to the nearest whole number or .5.

If the user enters a US and European shoe size, a calculation is done to determine which category the shoe belongs in. Below is the table mapping these shoe sizes to their categories.

| Male Category | Male US |    Europe |     Female US | Female Category |
| ------------- | ------: | --------: | ------------: | --------------- |
| Adult         |      17 | 51 & 51.5 |             - | Adult           |
| Adult         |      16 | 50 & 50.5 |             - | Adult           |
| Adult         |      15 | 49 & 49.5 |             - | Adult           |
| Adult         |      14 | 48 & 48.5 |            15 | Adult           |
| Adult         |      13 | 47 & 47.5 |            14 | Adult           |
| Adult         |    12.5 |      46.5 |            14 | Adult           |
| Adult         |      12 |        46 |            13 | Adult           |
| Adult         |    11.5 | 45 & 45.5 |            13 | Adult           |
| Adult         |      11 |      44.5 |          12.5 | Adult           |
| Adult         |    10.5 |        44 |            12 | Adult           |
| Adult         |      10 |      43.5 |            11 | Adult           |
| Adult         |     9.5 |        43 |          10.5 | Adult           |
| Adult         |       9 |      42.5 |          10.5 | Adult           |
| Adult         |     8.5 |        42 |            10 | Adult           |
| Adult         |       8 | 41 & 41.5 |           9.5 | Adult           |
| Adult         |     7.5 | 40 & 40.5 |             9 | Adult           |
| Adult         |       7 | 39 & 39.5 |           8.5 | Adult           |
| Boys          |     6.5 |      38.5 |             8 | Adult           |
| Boys          |       6 |        38 |           7.5 | Adult           |
| Boys          |     5.5 |      37.5 |             7 | Adult           |
| Boys          |       5 |        37 |             7 | Adult           |
| Boys          |     4.5 |      36.5 |           6.5 | Girls           |
| Boys          |       4 |        36 |             6 | Girls           |
| Boys          |     3.5 |      35.5 |           5.5 | Girls           |
| Boys          |       3 |        35 |             5 | Girls           |
| Boys          |     2.5 |      34.5 |           4.5 | Girls           |
| Boys          |       2 |        34 |           3.5 | Girls           |
| Boys          |     1.5 |      33.5 |   3 & 2.5 & 2 | Girls           |
| Boys          |       1 |        33 | 1.5 & 1 & 1/2 | Girls           |

| Category  |    Europe |  US | Gender      |
| --------- | --------: | --: | ----------- |
| Preschool |        32 |  13 | All genders |
| Preschool | 31 & 31.5 |  13 | All genders |
| Preschool | 30 & 30.5 |  12 | All genders |
| Preschool | 29 & 29.5 |  12 | All genders |
| Preschool | 28 & 28.5 |  11 | All genders |
| Preschool | 27 & 27.5 |  10 | All genders |

The goal is to tell the user if they should categorize the shoe a mens, womens, boys, girls, or preschool. You can see that, by correlating US and EU size, you can determine what type of shoe this is. In some cases, a US-EU size may seem to fall somewhere between the mapping. Like if a user enters a 12.5 and 46, then it could either round down to mens or up to womens. In this case, if the mapping is not obvious, then the "expert box" message should appear.

If the mapping otherwise doesn't make sense on these tables or falls outside of the ranges shown, show the "expert box" message.

For every stage of the of this UI process, it should be possible a user to move back and forth between the questions, in case they messed something up during the steps. It also shouldn't lose their answers if they do move back and decide to go forward again.

There should also be an option for the user to restart the process. it should double check with them when they try to reset. if they confirm, the form resets back to the beginning, like the user entered the page for the first time.

Throughout all of this, the UI should be very explicit about how the user should use the form. Be concise, but allow for areas to explain in more detail what is being asked for in the questions.

## Techstack

Use shadcn for UI comopnents and building this a single page React app. use strict typescript. Create a deploy yaml file for this project os that it can be deployed as a github page. Standardize components as much as possible (don't use multiple different variation of button). Keep files small and implement DRY principles.
