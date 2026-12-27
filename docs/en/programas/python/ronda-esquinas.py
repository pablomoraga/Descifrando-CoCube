from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

corners = [(40, 40, 60), (260, 40, 64), (260, 160, 67), (40, 160, 72)]
for x, y, note in corners:
    robot.go_to(x, y, 45)
    robot.note(note, 200)
