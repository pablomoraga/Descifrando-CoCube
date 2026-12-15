from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

input("Pulsa Intro para hacerle cosquillas")
robot.imagen("happy")
for vez in range(4):
    robot.nota(84, 80)
    robot.nota(79, 80)
robot.imagen("yes")
