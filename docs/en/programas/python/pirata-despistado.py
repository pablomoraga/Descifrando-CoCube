from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

# Three mistakes. Can you spot them?
robot.go_to(108, 95)          # 1
robot.note(60, 200)
robot.go_to(150, 58)
robot.note(64, 200)
robot.go_to(222, 145, 0)      # 2
robot.image("angry")        # 3
