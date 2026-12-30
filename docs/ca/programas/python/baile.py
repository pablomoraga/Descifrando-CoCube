from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

for vegada in range(2):            # tornada
    robot.esquerra(300, 40)
    robot.nota(67, 100)
    robot.dreta(300, 40)
    robot.nota(71, 100)
    robot.avanca(300)
    robot.recula(300)
robot.esquerra(1200, 45)      # final
robot.nota(79, 300)
