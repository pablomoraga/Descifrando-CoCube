from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

velocidad = 10
for vez in range(8):
    robot.izquierda(400, velocidad)
    velocidad = velocidad + 5
robot.imagen("confused")
