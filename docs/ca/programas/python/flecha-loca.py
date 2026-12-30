from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

temps = random.randint(1500, 4000)
robot.esquerra(temps, 45)
robot.esquerra(500, 20)
robot.imatge("surprised")
robot.nota(84, 300)
