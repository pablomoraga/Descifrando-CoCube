from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

x, y, angle = robot.on()
if x < 80:
    desti = 185       # pot de vidre
elif x < 150:
    desti = 255       # poma: orgànic
elif x < 220:
    desti = 45        # llauna: envasos
else:
    desti = 115       # diari: paper
robot.ves_a(x, 100)
robot.ves_a(desti, 100)
robot.ves_a(desti, 42)
robot.nota(79, 300)
