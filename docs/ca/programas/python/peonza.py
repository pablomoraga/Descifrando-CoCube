from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

velocitat = 10
for vegada in range(8):
    robot.esquerra(400, velocitat)
    velocitat = velocitat + 5
robot.imatge("confused")
