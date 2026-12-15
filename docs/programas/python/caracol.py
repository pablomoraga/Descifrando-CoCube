from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

interior = 5
for vuelta in range(14):
    robot.ruedas(interior, 45)
    robot.espera(0.5)
    interior = interior + 2
robot.frena()
