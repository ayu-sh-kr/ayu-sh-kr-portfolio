# Lleida’s Liquid Galaxy robotics workshop pairs Gemini with XLeRobot

Robotics with Gemini was on the student programme at [DevFest Lleida](/events/devfest-lleida-2026/) in December. On **Monday, 4 January 2027**, GDG Lleida is opening a hands-on workshop where developers will use Gemini to design control policies for **XLeRobot**.

The Liquid Galaxy workshop runs from **09:00 to 13:00 CET** at Parc Agrobiotech, **Parc de Gardeny, edifici 23A**, 25003 Lleida, Spain. [RSVP with GDG Lleida](https://gdg.community.dev/events/details/google-gdg-lleida-presents-taller-de-liquid-galaxy-y-robotica-con-gemini/) for the in-person session in the building's auditorium (*sala de actos*).

## How a robot chooses its next move

A policy takes observations, such as a camera image and the current position of a robot’s joints, and chooses an action.

Consider a gripper reaching for a cup. If the cup slides a few centimetres to the left, repeating the original movement could leave the gripper closing on empty space. A policy can use the new image to adjust the reach.

The [XLeRobot documentation](https://xlerobot.readthedocs.io/en/latest/software/getting_started/VLA_smol.html) shows how the platform records camera views alongside the movements of two arms. It’s a useful introduction to the hardware ahead of the workshop.
