from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

for vez in range(2):            # estribillo
    robot.izquierda(300, 40)
    robot.nota(67, 100)
    robot.derecha(300, 40)
    robot.nota(71, 100)
    robot.avanza(300)
    robot.retrocede(300)
robot.izquierda(1200, 45)      # final
robot.nota(79, 300)
