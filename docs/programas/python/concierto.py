from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

# Python envía las órdenes de una en una.
# Para bailar a la vez, deja las ruedas en marcha y toca encima.
for vuelta in range(4):
    robot.ruedas(-35, 35)
    robot.nota(60, 200)
    robot.ruedas(35, -35)
    robot.nota(67, 200)
robot.frena()
