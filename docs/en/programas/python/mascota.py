from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

energy = 5
while True:
    what = input("play or eat: ")
    if what == "eat":
        energy = energy + 3
        robot.image("heart")
    elif energy > 0:
        energy = energy - 1
        robot.image("happy")
        robot.left(500, 40)
        robot.right(500, 40)
    else:
        robot.image("asleep")
