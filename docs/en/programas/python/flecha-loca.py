from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

time = random.randint(1500, 4000)
robot.left(time, 45)
robot.left(500, 20)
robot.image("surprised")
robot.note(84, 300)
