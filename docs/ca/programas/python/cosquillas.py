from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

input("Prem Retorn per fer-li pessigolles")
robot.imatge("happy")
for vegada in range(4):
    robot.nota(84, 80)
    robot.nota(79, 80)
robot.imatge("yes")
