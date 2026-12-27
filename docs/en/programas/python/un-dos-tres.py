from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

for round in range(random.randint(4, 8)):
    robot.image("asleep")
    tempo = random.randint(150, 500) / 1000
    for note in range(random.randint(3, 8)):
        robot.note(72, 100)
        robot.wait(tempo)
    robot.right(1400, 40)
    robot.image("angry")
    robot.note(48, 400)
    robot.wait(3)
    robot.left(1400, 40)
robot.image("happy")
