from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    key = input("a or b? ")
    if key == "a":
        robot.image("happy")
        robot.note(76, 200)
    else:
        robot.image("angry")
        robot.note(40, 400)
